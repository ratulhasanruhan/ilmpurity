import { Download, FileImage, FileText } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import MarksheetPreview from '@/certification/marksheet-generator/marksheet-preview';
import { marksheetForStudent } from '@/certification/marksheet-generator/merge';
import {
   generatePDF,
   generatePNG,
   sanitizeFilename,
} from '@/certification/marksheet-generator/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface DynamicMarksheetProps {
   template: MarksheetTemplate;
   courseName: string;
   studentName: string;
   completionDate: string;
   studentMarks: StudentMarks;
}

type DownloadFormat = 'png' | 'pdf';

const DynamicMarksheet = ({
   template,
   courseName,
   studentName,
   completionDate,
   studentMarks,
}: DynamicMarksheetProps) => {
   const [downloadFormat, setDownloadFormat] = useState<DownloadFormat>('pdf');
   const [isGenerating, setIsGenerating] = useState(false);
   const [isCapturing, setIsCapturing] = useState(false);
   const marksheetRef = useRef<HTMLDivElement>(null);

   const { design, colorScheme } = template.template_data;
   const data = marksheetForStudent(template.template_data, {
      studentName,
      courseName,
      completionDate,
      studentMarks,
      logoUrl: template.logo_path,
   });

   const handleDownload = async () => {
      if (!marksheetRef.current) {
         return;
      }

      setIsGenerating(true);

      try {
         setIsCapturing(true);
         await new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
         );

         const filename = `${sanitizeFilename(`${studentName}-${courseName}-marksheet`)}.${downloadFormat}`;

         if (downloadFormat === 'pdf') {
            await generatePDF(marksheetRef.current, filename);
         } else {
            await generatePNG(marksheetRef.current, filename);
         }

         toast.success(`Marksheet saved as ${downloadFormat.toUpperCase()}!`);
      } catch (error) {
         console.error(error);
         toast.error(
            'Failed to generate the marksheet. Please try again or use a different browser.',
         );
      } finally {
         setIsCapturing(false);
         setIsGenerating(false);
      }
   };

   return (
      <Card className="mx-auto max-w-175 space-y-7 p-6">
         <MarksheetPreview
            ref={marksheetRef}
            design={design}
            data={data}
            colorScheme={colorScheme}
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
                     id="marksheet-pdf"
                  />
                  <Label
                     htmlFor="marksheet-pdf"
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
                     id="marksheet-png"
                  />
                  <Label
                     htmlFor="marksheet-png"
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

export default DynamicMarksheet;
