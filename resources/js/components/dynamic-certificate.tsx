import { Download, FileImage, FileText } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import CertificatePreview from '@/certification/certificate-generator/certificate-preview';
import { certificateForStudent } from '@/certification/certificate-generator/merge';
import {
   generatePDF,
   generatePNG,
   sanitizeFilename,
} from '@/certification/certificate-generator/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface DynamicCertificateProps {
   template: CertificateTemplate;
   courseName: string;
   studentName: string;
   completionDate: string;
   /** Overall grade, when the course or exam produced one */
   grade?: string;
}

type DownloadFormat = 'png' | 'pdf';

const DynamicCertificate = ({
   template,
   courseName,
   studentName,
   completionDate,
   grade,
}: DynamicCertificateProps) => {
   const [downloadFormat, setDownloadFormat] = useState<DownloadFormat>('pdf');
   const [isGenerating, setIsGenerating] = useState(false);
   const [isCapturing, setIsCapturing] = useState(false);
   const certificateRef = useRef<HTMLDivElement>(null);

   const { design, colorScheme, labels } = template.template_data;
   const data = certificateForStudent(template.template_data, {
      studentName,
      courseName,
      completionDate,
      grade,
      logoUrl: template.logo_path,
   });

   const handleDownload = async () => {
      if (!certificateRef.current) {
         return;
      }

      setIsGenerating(true);

      try {
         // Templates switch to their pdf-capture spacing while this is true
         setIsCapturing(true);
         // Double rAF: the first frame lets React commit the new props, the
         // second lets the browser paint before the capture reads the DOM.
         await new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
         );

         const filename = `${sanitizeFilename(`${studentName}-${courseName}-certificate`)}.${downloadFormat}`;

         if (downloadFormat === 'pdf') {
            await generatePDF(certificateRef.current, filename);
         } else {
            await generatePNG(certificateRef.current, filename);
         }

         toast.success(`Certificate saved as ${downloadFormat.toUpperCase()}!`);
      } catch (error) {
         console.error(error);
         toast.error(
            'Failed to generate the certificate. Please try again or use a different browser.',
         );
      } finally {
         setIsCapturing(false);
         setIsGenerating(false);
      }
   };

   return (
      <Card className="mx-auto max-w-225 space-y-7 p-6">
         <CertificatePreview
            ref={certificateRef}
            template={design}
            data={data}
            colorScheme={colorScheme}
            templateLabels={labels}
            isCapturing={isCapturing}
         />

         <div className="space-y-4">
            <RadioGroup
               value={downloadFormat}
               onValueChange={(value) =>
                  setDownloadFormat(value as DownloadFormat)
               }
               className="flex justify-center space-x-6"
            >
               <div className="flex items-center space-x-2">
                  <RadioGroupItem
                     className="cursor-pointer"
                     value="pdf"
                     id="pdf"
                  />
                  <Label
                     htmlFor="pdf"
                     className="mb-0 flex cursor-pointer items-center gap-2"
                  >
                     <FileText className="h-4 w-4" />
                     PDF Document
                  </Label>
               </div>
               <div className="flex items-center space-x-2">
                  <RadioGroupItem
                     className="cursor-pointer"
                     value="png"
                     id="png"
                  />
                  <Label
                     htmlFor="png"
                     className="mb-0 flex cursor-pointer items-center gap-2"
                  >
                     <FileImage className="h-4 w-4" />
                     PNG Image
                  </Label>
               </div>
            </RadioGroup>

            <Button
               variant="outline"
               className="w-full"
               disabled={isGenerating}
               onClick={handleDownload}
            >
               <Download className="mr-2 h-4 w-4" />
               {isGenerating
                  ? 'Generating…'
                  : `Download as ${downloadFormat.toUpperCase()}`}
            </Button>
         </div>
      </Card>
   );
};

export default DynamicCertificate;
