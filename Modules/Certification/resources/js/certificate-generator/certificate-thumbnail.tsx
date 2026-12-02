import AcademicTemplate from './templates/academic-template';
import ClassicTemplate from './templates/classic-template';
import ElegantTemplate from './templates/elegant-template';
import ModernTemplate from './templates/modern-template';
import type {
   CertificateData,
   ColorScheme,
   TemplateId,
   TemplateLabels,
} from './types';
import { CERT_HEIGHT, CERT_WIDTH } from './utils';

interface CertificateThumbnailProps {
   template: TemplateId;
   data: CertificateData;
   colorScheme: ColorScheme;
   templateLabels?: TemplateLabels;
   /** Rendered width in px; height follows the certificate's aspect ratio */
   width: number;
   className?: string;
}

const TEMPLATE_COMPONENTS = {
   classic: ClassicTemplate,
   academic: AcademicTemplate,
   elegant: ElegantTemplate,
   modern: ModernTemplate,
} as const;

/**
 * A non-interactive, scaled-down render of a real certificate template.
 * Used for the template picker cards and the admin list previews, so both show
 * the actual design rather than an approximation of it.
 */
const CertificateThumbnail = ({
   template,
   data,
   colorScheme,
   templateLabels,
   width,
   className,
}: CertificateThumbnailProps) => {
   const scale = width / CERT_WIDTH;
   const Template = TEMPLATE_COMPONENTS[template];

   return (
      <div
         className={className}
         style={{
            width,
            height: Math.round(CERT_HEIGHT * scale),
            overflow: 'hidden',
            position: 'relative',
            background: '#ffffff',
            pointerEvents: 'none',
            userSelect: 'none',
         }}
      >
         <div
            style={{
               width: CERT_WIDTH,
               height: CERT_HEIGHT,
               transform: `scale(${scale})`,
               transformOrigin: 'top left',
               position: 'absolute',
               top: 0,
               left: 0,
            }}
         >
            <Template
               {...data}
               colorScheme={colorScheme}
               templateLabels={templateLabels}
            />
         </div>
      </div>
   );
};

export default CertificateThumbnail;
