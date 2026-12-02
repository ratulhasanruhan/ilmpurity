import { Form, useForm } from '@inertiajs/react';
import { ImagePlus, X } from 'lucide-react';
import React, { useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import { toast } from 'sonner';
import ChunkedUploaderInput from '@/components/chunked-uploader-input';
import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { Button } from '@/components/ui/button';
import {
   Dialog,
   DialogContent,
   DialogFooter,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import mediaLibrary from '@/routes/media-library';
import type { MediaFolder, MediaGroupOption, MediaGroupValue } from './types';

const CHUNKED_GROUPS: MediaGroupValue[] = ['videos', 'documents', 'compressed'];
const MAX_IMAGES = 4;
// Matches StoreMediaItemRequest's `files.*` rule and this app's existing
// chunked-upload image bucket (ChunkInitiateRequest) — 2MB is this app's
// standing image-size policy, not just this server's php.ini ceiling.
const MAX_IMAGE_SIZE_MB = 2;
const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;

/**
 * ChunkedUploaderInput's `filetype` prop must be one of ChunkInitiateRequest's
 * known buckets (audio/video/lesson_video/document/image/zip/update) — that
 * value picks the allowed mime types/extensions/max size server-side, so an
 * unrecognized value (e.g. "media-library") silently falls back to empty
 * allow-lists and every upload fails validation.
 */
const CHUNKED_FILETYPES: Partial<Record<MediaGroupValue, string>> = {
   videos: 'video',
   documents: 'document',
   compressed: 'zip',
};

interface SelectedImage {
   file: File;
   preview: string;
}

interface Props {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   groups: MediaGroupOption[];
   folders: MediaFolder[];
   defaultFolderId: number | string | null;
}

const UploadDialog = ({
   open,
   onOpenChange,
   groups,
   folders,
   defaultFolderId,
}: Props) => {
   const { data, setData, reset } = useForm<{
      group: MediaGroupValue;
      media_folder_id: string | null;
      file: File | null;
      upload_id: string | number;
   }>({
      group: groups[0]?.value ?? 'images',
      media_folder_id: defaultFolderId ? String(defaultFolderId) : 'none',
      file: null,
      upload_id: '',
   });

   const [isSubmit, setIsSubmit] = useState(false);
   const [isFileSelected, setIsFileSelected] = useState(false);
   const [selectedImages, setSelectedImages] = useState<SelectedImage[]>([]);
   const [isImagesUploading, setIsImagesUploading] = useState(false);
   const submitRef = React.useRef<(() => void) | null>(null);
   const uploadIdRef = React.useRef<string | number>('');
   const [dragOver, setDragOver] = useState(false);
   const [formKey, setFormKey] = useState(0);

   const isChunked = CHUNKED_GROUPS.includes(data.group);
   const isImages = data.group === 'images';
   const resolvedFolderId =
      data.media_folder_id === 'none' ? null : data.media_folder_id;

   const canSubmit = isImages ? selectedImages.length > 0 : isFileSelected;

   const formDefinition = isChunked
      ? mediaLibrary.storeFromUpload.form.post()
      : mediaLibrary.store.form.post();

   // Selected images live only as client-side object URLs — release them
   // whenever the dialog actually closes, otherwise every upload session
   // leaks blob URLs. Both the Close button and Dialog's own onOpenChange
   // (Escape/overlay click) route through this so cleanup never depends on
   // which one fired.
   const closeDialog = () => {
      setSelectedImages((prev) => {
         prev.forEach((img) => URL.revokeObjectURL(img.preview));

         return [];
      });
      setIsImagesUploading(false);
      onOpenChange(false);
   };

   const addImages = (incoming: FileList | File[]) => {
      const room = MAX_IMAGES - selectedImages.length;

      if (room <= 0) {
         toast.error(
            `You can only select up to ${MAX_IMAGES} images at a time.`,
         );

         return;
      }

      const candidates = Array.from(incoming).filter((file) =>
         file.type.startsWith('image/'),
      );

      const oversized = candidates.filter(
         (file) => file.size > MAX_IMAGE_SIZE_BYTES,
      );
      const files = candidates.filter(
         (file) => file.size <= MAX_IMAGE_SIZE_BYTES,
      );

      if (oversized.length > 0) {
         toast.error(
            oversized.length === 1
               ? `"${oversized[0].name}" is larger than ${MAX_IMAGE_SIZE_MB}MB and was skipped.`
               : `${oversized.length} images were larger than ${MAX_IMAGE_SIZE_MB}MB and were skipped.`,
         );
      }

      const accepted = files.slice(0, room);

      if (files.length > accepted.length) {
         toast.error(`Only ${MAX_IMAGES} images can be selected at a time.`);
      }

      const next = accepted.map((file) => ({
         file,
         preview: URL.createObjectURL(file),
      }));

      setSelectedImages((prev) => [...prev, ...next]);
   };

   const removeSelectedImage = (index: number) => {
      setSelectedImages((prev) => {
         URL.revokeObjectURL(prev[index].preview);

         return prev.filter((_, i) => i !== index);
      });
   };

   const handleImagesInput = (event: ChangeEvent<HTMLInputElement>) => {
      if (event.target.files) {
         addImages(event.target.files);
      }

      event.target.value = '';
   };

   const handleImagesDrop = (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setDragOver(false);
      addImages(event.dataTransfer.files);
   };

   const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];

      if (file) {
         setData('file', file);
         setIsFileSelected(true);
      }
   };

   const handleDrop = (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setDragOver(false);

      const file = event.dataTransfer.files?.[0];

      if (file) {
         setData('file', file);
         setIsFileSelected(true);
      }
   };

   const handleChunkedUploaded = (fileData: ChunkUploadedFileData) => {
      // Chunked upload is complete, now submit the form
      uploadIdRef.current = fileData.upload_id;
      submitRef.current?.();
      setIsFileSelected(false);
      setIsSubmit(false);
   };

   const handleSubmit = (submit: () => void) => {
      if (isChunked && isFileSelected) {
         setIsSubmit(true);

         return;
      }

      if (isImages) {
         setIsImagesUploading(true);
      }

      submit();
   };

   return (
      <Dialog
         open={open}
         onOpenChange={(nextOpen) => {
            if ((isSubmit || isImagesUploading) && !nextOpen) {
               return;
            }

            if (!nextOpen) {
               closeDialog();

               return;
            }

            onOpenChange(nextOpen);
            setFormKey((k) => k + 1);
            reset();
            setIsSubmit(false);
            setIsFileSelected(false);
         }}
      >
         <DialogContent className="sm:max-w-md">
            <DialogHeader>
               <DialogTitle>Upload to Media Library</DialogTitle>
            </DialogHeader>

            <Form
               key={formKey}
               {...formDefinition}
               transform={(formData) => ({
                  ...formData,
                  group: data.group,
                  media_folder_id: resolvedFolderId,
                  ...(isChunked
                     ? { upload_id: uploadIdRef.current }
                     : isImages
                       ? { files: selectedImages.map((img) => img.file) }
                       : { file: data.file }),
               })}
               onSuccess={() => {
                  toast.success(
                     isImages && selectedImages.length > 1
                        ? `${selectedImages.length} images uploaded successfully.`
                        : 'File uploaded successfully.',
                  );
                  reset();
                  closeDialog();
                  setIsSubmit(false);
                  setIsFileSelected(false);
               }}
               onError={(errors) => {
                  // Show all validation errors in a toast
                  Object.values(errors).forEach((errorMsg) => {
                     toast.error(String(errorMsg));
                  });
                  if (isImages) setIsImagesUploading(false);
                  setIsSubmit(false);
               }}
            >
               {({ errors, processing, submit, progress }) => {
                  submitRef.current = submit;

                  return (
                     <>
                        <div className="space-y-4">
                           <div className="space-y-2">
                              <Label>File group</Label>
                              <Select
                                 value={data.group}
                                 onValueChange={(value) =>
                                    setData('group', value as MediaGroupValue)
                                 }
                              >
                                 <SelectTrigger className="w-full">
                                    <SelectValue />
                                 </SelectTrigger>
                                 <SelectContent>
                                    {groups.map((option) => (
                                       <SelectItem
                                          key={option.value}
                                          value={option.value}
                                       >
                                          {option.label}
                                       </SelectItem>
                                    ))}
                                 </SelectContent>
                              </Select>
                           </div>

                           <div className="space-y-2">
                              <Label>Folder (optional)</Label>
                              <Select
                                 value={data.media_folder_id ?? 'none'}
                                 onValueChange={(value) =>
                                    setData('media_folder_id', value)
                                 }
                              >
                                 <SelectTrigger className="w-full">
                                    <SelectValue />
                                 </SelectTrigger>
                                 <SelectContent>
                                    <SelectItem value="none">
                                       Uncategorized
                                    </SelectItem>
                                    {folders.map((folder) => (
                                       <SelectItem
                                          key={folder.id}
                                          value={String(folder.id)}
                                       >
                                          {folder.name}
                                       </SelectItem>
                                    ))}
                                 </SelectContent>
                              </Select>
                           </div>

                           {isChunked ? (
                              <div className="space-y-2">
                                 <Label>File</Label>
                                 <ChunkedUploaderInput
                                    delayUpload
                                    filetype={
                                       CHUNKED_FILETYPES[data.group] ?? 'video'
                                    }
                                    isSubmit={isSubmit}
                                    onFileSelected={() =>
                                       setIsFileSelected(true)
                                    }
                                    onFileUploaded={handleChunkedUploaded}
                                    onError={(message) => {
                                       setIsSubmit(false);
                                       toast.error(message);
                                    }}
                                 />
                                 <InputError message={errors.upload_id} />
                              </div>
                           ) : (
                              <div className="space-y-3">
                                 <span className="text-sm font-medium">
                                    Files
                                 </span>
                                 <label
                                    htmlFor="images"
                                    className={cn(
                                       'flex h-10 cursor-pointer items-center gap-1 rounded-lg border p-3 text-center transition-colors hover:border-foreground',
                                       (selectedImages.length >= MAX_IMAGES ||
                                          isImagesUploading) &&
                                          'pointer-events-none opacity-50',
                                    )}
                                 >
                                    <ImagePlus className="size-4 text-muted-foreground" />
                                    <span className="text-xs text-muted-foreground">
                                       Select up to {MAX_IMAGES} images. Max{' '}
                                       {MAX_IMAGE_SIZE_MB}MB per image.
                                    </span>
                                 </label>

                                 <input
                                    id="images"
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    multiple
                                    disabled={
                                       selectedImages.length >= MAX_IMAGES ||
                                       isImagesUploading
                                    }
                                    onChange={handleImagesInput}
                                 />

                                 {selectedImages.length > 0 && (
                                    <div className="space-y-2">
                                       <p className="text-sm font-medium">
                                          Selected Images (
                                          {selectedImages.length}/{MAX_IMAGES})
                                       </p>
                                       <div className="grid grid-cols-2 gap-2">
                                          {selectedImages.map((img, index) => (
                                             <div
                                                key={index}
                                                className="group relative overflow-hidden rounded-lg border"
                                             >
                                                <img
                                                   src={img.preview}
                                                   alt={img.file.name}
                                                   className="h-24 w-full object-cover"
                                                />
                                                {!isImagesUploading && (
                                                   <button
                                                      type="button"
                                                      onClick={() =>
                                                         removeSelectedImage(
                                                            index,
                                                         )
                                                      }
                                                      className="absolute top-1 right-1 rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                                                   >
                                                      <X className="h-3 w-3" />
                                                   </button>
                                                )}
                                                <div className="absolute right-0 bottom-0 left-0 truncate bg-background/80 p-1 text-xs">
                                                   {img.file.name}
                                                </div>
                                             </div>
                                          ))}
                                       </div>
                                    </div>
                                 )}

                                 {isImagesUploading && (
                                    <div className="space-y-1">
                                       <Progress
                                          value={progress?.percentage ?? 0}
                                       />
                                       <p className="text-xs text-muted-foreground">
                                          Uploading {selectedImages.length}{' '}
                                          {selectedImages.length === 1
                                             ? 'image'
                                             : 'images'}
                                          … {progress?.percentage ?? 0}%
                                       </p>
                                    </div>
                                 )}

                                 <InputError
                                    message={errors.files || errors['files.0']}
                                 />
                              </div>
                           )}
                        </div>

                        <DialogFooter className="mt-6 gap-2">
                           <Button
                              variant="outline"
                              type="button"
                              disabled={isSubmit || isImagesUploading}
                              onClick={closeDialog}
                           >
                              Close
                           </Button>
                           <LoadingButton
                              type="button"
                              loading={
                                 processing || isSubmit || isImagesUploading
                              }
                              disabled={
                                 processing ||
                                 isSubmit ||
                                 isImagesUploading ||
                                 !canSubmit
                              }
                              onClick={() => handleSubmit(submit)}
                           >
                              Upload
                           </LoadingButton>
                        </DialogFooter>
                     </>
                  );
               }}
            </Form>
         </DialogContent>
      </Dialog>
   );
};

export default UploadDialog;
