import ChunkedUploaderInput from '@/components/chunked-uploader-input';
import LoadingButton from '@/components/loading-button';
import { MediaPickerDialog } from '@/components/media-library/media-picker-dialog';
import { MediaPickerField } from '@/components/media-library/media-picker-field';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import DashboardLayout from '@/layouts/dashboard/layout';
import { update } from '@/routes/products';
import productFiles from '@/routes/products/files';
import productImages from '@/routes/products/images';
import { Form, router, usePage } from '@inertiajs/react';
import { File as FileIcon, Trash2, Library } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';

const formatBytes = (bytes: number) => {
   if (!bytes) {
      return '0 B';
   }

   const units = ['B', 'KB', 'MB', 'GB'];
   const exponent = Math.min(
      Math.floor(Math.log(bytes) / Math.log(1024)),
      units.length - 1,
   );

   return `${(bytes / 1024 ** exponent).toFixed(1)} ${units[exponent]}`;
};

const Media = () => {
   const { props } = usePage<ProductUpdateProps>();
   const { tab, product } = props;
   const [uploadingImages, setUploadingImages] = useState(false);
   const [uploadingFiles, setUploadingFiles] = useState(false);

   const [pickerTarget, setPickerTarget] = useState<'images' | 'files' | null>(
      null,
   );

   const handleLibrarySelect = (items: any[]) => {
      if (!items || items.length === 0) {
         return;
      }

      const ids = items.map((item) => item.id);

      if (pickerTarget === 'images') {
         setUploadingImages(true);
         router.post(
            productImages.store(),
            { product_id: String(product.id), images_media_ids: ids },
            {
               preserveScroll: true,
               onFinish: () => setUploadingImages(false),
            },
         );
      } else if (pickerTarget === 'files') {
         setUploadingFiles(true);
         router.post(
            productFiles.store(),
            { product_id: String(product.id), files_media_ids: ids },
            {
               preserveScroll: true,
               onFinish: () => setUploadingFiles(false),
            },
         );
      }

      setPickerTarget(null);
   };

   const uploadImages = (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;

      if (!files || files.length === 0) {
         return;
      }

      const formData = new FormData();
      formData.append('product_id', String(product.id));
      Array.from(files).forEach((file) => formData.append('images[]', file));

      setUploadingImages(true);
      router.post(productImages.store(), formData, {
         preserveScroll: true,
         onFinish: () => setUploadingImages(false),
      });
      e.target.value = '';
   };

   const uploadFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;

      if (!files || files.length === 0) {
         return;
      }

      const formData = new FormData();
      formData.append('product_id', String(product.id));
      Array.from(files).forEach((file) => formData.append('files[]', file));

      setUploadingFiles(true);
      router.post(productFiles.store(), formData, {
         preserveScroll: true,
         onFinish: () => setUploadingFiles(false),
      });
      e.target.value = '';
   };

   return (
      <div className="space-y-6">
         <MediaPickerDialog
            open={!!pickerTarget}
            onOpenChange={(isOpen) => {
               if (!isOpen) {
                  setPickerTarget(null);
               }
            }}
            multiple
            accept={pickerTarget === 'images' ? ['images'] : undefined}
            onSelectMultiple={handleLibrarySelect}
         />
         <Card className="container p-4 sm:p-6">
            <Form
               {...update.form({ id: product.id })}
               className="space-y-4"
               options={{ preserveScroll: true }}
            >
               {({ processing, errors }) => (
                  <>
                     <input type="hidden" name="tab" value={tab} />

                     <MediaPickerField
                        label="Thumbnail"
                        name="thumbnail"
                        mediaUrlName="thumbnail_media_url"
                        accept={['images']}
                        defaultUrl={product.thumbnail ?? null}
                        error={errors.thumbnail}
                     />

                     <LoadingButton
                        loading={processing}
                        className="float-end mt-4"
                     >
                        Save Changes
                     </LoadingButton>
                  </>
               )}
            </Form>
         </Card>

         <Card className="container space-y-4 p-4 sm:p-6">
            <div className="flex items-center justify-between">
               <div>
                  <h3 className="font-medium">Gallery Images</h3>
                  <p className="text-sm text-muted-foreground">
                     Shown on the public product page. Up to 8 images.
                  </p>
               </div>
               <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <Button
                     type="button"
                     variant="outline"
                     size="sm"
                     onClick={() => setPickerTarget('images')}
                     disabled={uploadingImages}
                  >
                     <Library className="mr-2 h-4 w-4" />
                     Use From Library
                  </Button>
                  <Input
                     type="file"
                     multiple
                     accept="image/*"
                     disabled={uploadingImages}
                     onChange={uploadImages}
                     className="max-w-[250px]"
                  />
               </div>
            </div>

            {product.images && product.images.length > 0 ? (
               <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {product.images.map((image) => (
                     <div key={image.id} className="group relative">
                        <img
                           src={image.url}
                           alt={image.name}
                           className="aspect-square w-full rounded-md object-cover"
                        />
                        <Button
                           type="button"
                           size="icon"
                           variant="destructive"
                           className="absolute top-1 right-1 h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100"
                           onClick={() =>
                              router.delete(
                                 productImages.destroy.url({
                                    product: Number(product.id),
                                    media: image.id,
                                 }),
                                 { preserveScroll: true },
                              )
                           }
                        >
                           <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                     </div>
                  ))}
               </div>
            ) : (
               <p className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">
                  No gallery images uploaded yet
               </p>
            )}
         </Card>

         {product.type !== 'physical' && (
            <Card className="container space-y-4 p-4 sm:p-6">
               <div className="flex items-center justify-between">
                  <div>
                     <h3 className="font-medium">Downloadable Files</h3>
                     <p className="text-sm text-muted-foreground">
                        Delivered to buyers after purchase. Up to 5 files, 50MB
                        each.
                     </p>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setPickerTarget('files')}
                        disabled={uploadingFiles}
                     >
                        <Library className="mr-2 h-4 w-4" />
                        Use From Library
                     </Button>
                     <div className="max-w-[300px]">
                        <ChunkedUploaderInput
                           isSubmit={false}
                           storage="local"
                           filetype="file"
                           delayUpload={false}
                           onFileUploaded={(fileData) => {
                              setUploadingFiles(true);
                              router.post(
                                 productFiles.store(),
                                 {
                                    product_id: String(product.id),
                                    chunked_upload_id: fileData.upload_id,
                                 },
                                 {
                                    preserveScroll: true,
                                    onFinish: () => setUploadingFiles(false),
                                 },
                              );
                           }}
                        />
                     </div>
                  </div>
               </div>

               {product.files && product.files.length > 0 ? (
                  <div className="space-y-2">
                     {product.files.map((file) => (
                        <div
                           key={file.id}
                           className="flex items-center justify-between rounded-lg border px-4 py-2"
                        >
                           <div className="flex items-center gap-3">
                              <FileIcon className="h-4 w-4 text-muted-foreground" />
                              <div>
                                 <p className="text-sm font-medium">
                                    {file.name}
                                 </p>
                                 <p className="text-xs text-muted-foreground">
                                    {formatBytes(file.size)}
                                 </p>
                              </div>
                           </div>
                           <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              onClick={() =>
                                 router.delete(
                                    productFiles.destroy.url({
                                       product: Number(product.id),
                                       media: file.id,
                                    }),
                                    { preserveScroll: true },
                                 )
                              }
                           >
                              <Trash2 className="h-4 w-4 text-destructive" />
                           </Button>
                        </div>
                     ))}
                  </div>
               ) : (
                  <p className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">
                     No downloadable files uploaded yet
                  </p>
               )}
            </Card>
         )}
      </div>
   );
};

Media.layout = (page: ReactNode) => <DashboardLayout children={page} />;

export default Media;
