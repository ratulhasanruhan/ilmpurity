import ActionsDropdown from '@/components/actions-dropdown';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { activate, destroy, edit } from '@/routes/certificate/templates';
import { Link, router } from '@inertiajs/react';
import { Award, Check, Edit } from 'lucide-react';
import { useState } from 'react';
import CertificatePreview from '../certificate-generator/certificate-preview';
import CertificateThumbnail from '../certificate-generator/certificate-thumbnail';
import { certificateForPreview } from '../certificate-generator/merge';

interface CertificateCardProps {
   type: 'course' | 'exam';
   template: CertificateTemplate;
}

const THUMBNAIL_WIDTH = 300;

const CertificateCard = ({ type, template }: CertificateCardProps) => {
   const [previewTemplate, setPreviewTemplate] =
      useState<CertificateTemplate | null>(null);

   const template_data = template.template_data;
   const previewData = certificateForPreview(
      template_data.content,
      template.logo_path,
   );

   const handleActivate = (templateId: number) => {
      router.post(
         activate(templateId),
         { type },
         {
            preserveScroll: true,
         },
      );
   };

   const handlePreview = (template: CertificateTemplate) => {
      setPreviewTemplate(template);
   };

   const handleClosePreview = () => {
      setPreviewTemplate(null);
   };

   return (
      <>
         <Card
            key={template.id}
            className={cn(
               'relative space-y-6 py-4 md:py-6',
               template.is_active
                  ? 'ring-2 ring-foreground'
                  : 'hover:ring-1 hover:ring-foreground',
            )}
         >
            <CardHeader className="flex flex-row items-center justify-between px-4 md:px-6">
               <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-muted-foreground" />
                  {template.name}
                  {template.is_active && (
                     <Badge variant="default" className="rounded-full">
                        <Check className="mr-1 h-3 w-3" />
                        Active
                     </Badge>
                  )}
               </CardTitle>

               <ActionsDropdown
                  routes={[
                     {
                        label: 'Delete',
                        method: 'delete',
                        route: destroy.url(template.id as number),
                        message:
                           'Are you sure you want to delete this certificate template?',
                     },
                  ]}
                  component={
                     <>
                        {!template.is_active && (
                           <Button
                              size="sm"
                              variant="ghost"
                              className="w-full justify-start has-[svg]:!px-2"
                              onClick={() =>
                                 handleActivate(template.id as number)
                              }
                           >
                              <Check size={15} />
                              Activate
                           </Button>
                        )}
                        <Button
                           asChild
                           size="sm"
                           variant="ghost"
                           className="w-full justify-start has-[svg]:!px-2"
                        >
                           <Link href={edit(template.id)}>
                              <Edit size={15} />
                              Edit
                           </Link>
                        </Button>
                     </>
                  }
               />
            </CardHeader>

            <CardContent className="space-y-4 px-4 md:px-6">
               {/* Mini preview — the real design, scaled down */}
               <button
                  type="button"
                  onClick={() => handlePreview(template)}
                  className="block w-full cursor-pointer overflow-hidden rounded-lg border transition-all hover:shadow-md"
                  aria-label={`Preview ${template.name}`}
               >
                  <CertificateThumbnail
                     template={template_data.design}
                     data={previewData}
                     colorScheme={template_data.colorScheme}
                     templateLabels={template_data.labels}
                     width={THUMBNAIL_WIDTH}
                     className="mx-auto"
                  />
               </button>

               <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-muted-foreground capitalize">
                     {template_data.design} · {template_data.category}
                  </span>
                  <span className="ml-auto flex gap-1">
                     {[
                        template_data.colorScheme.borderColorPrimary,
                        template_data.colorScheme.primary,
                        template_data.colorScheme.accent,
                        template_data.colorScheme.background,
                     ].map((color, index) => (
                        <span
                           key={index}
                           className="h-4 w-4 rounded border"
                           style={{ backgroundColor: color }}
                        />
                     ))}
                  </span>
               </div>
            </CardContent>
         </Card>

         {/* Preview Dialog */}
         {previewTemplate && (
            <Dialog
               open={!!previewTemplate}
               onOpenChange={(open) => !open && handleClosePreview()}
            >
               <DialogContent className="w-full gap-0 overflow-y-auto p-0 sm:max-w-3xl">
                  <ScrollArea className="max-h-[90vh]">
                     <div className="p-6">
                        <DialogHeader className="mb-6">
                           <DialogTitle>
                              Preview: {previewTemplate?.name}
                           </DialogTitle>
                        </DialogHeader>

                        <CertificatePreview
                           template={template_data.design}
                           data={previewData}
                           colorScheme={template_data.colorScheme}
                           templateLabels={template_data.labels}
                        />
                     </div>
                  </ScrollArea>
               </DialogContent>
            </Dialog>
         )}
      </>
   );
};

export default CertificateCard;
