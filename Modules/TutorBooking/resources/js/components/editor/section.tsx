import LoadingButton from '@/components/loading-button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { FormEvent, ReactNode } from 'react';

/**
 * Frame shared by the editor sections: a title, the fields, and a save button.
 */
const Section = ({
   title,
   description,
   processing,
   onSubmit,
   saveLabel = 'Save and continue',
   children,
}: {
   title: string;
   description?: string;
   processing: boolean;
   onSubmit: () => void;
   saveLabel?: string;
   children: ReactNode;
}) => (
   <Card>
      <CardHeader>
         <CardTitle className="text-base">{title}</CardTitle>
         {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
         )}
      </CardHeader>
      <CardContent>
         <form
            className="space-y-5"
            onSubmit={(event: FormEvent) => {
               event.preventDefault();
               onSubmit();
            }}
         >
            {children}
            <LoadingButton
               type="submit"
               loading={processing}
               disabled={processing}
            >
               {saveLabel}
            </LoadingButton>
         </form>
      </CardContent>
   </Card>
);

export default Section;
