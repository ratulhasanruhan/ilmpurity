import { BorderClassic } from './borders/border-classic';
import { BorderDecor1 } from './borders/border-decor-1';
import { BorderDecor2 } from './borders/border-decor-2';
import { BorderElegant } from './borders/border-elegant';
import { BorderMinimal1 } from './borders/border-minimal-1';
import { BorderModern } from './borders/border-modern';

/**
 * Shared decoration layers rendered inside each certificate template.
 *
 * Pattern  — subtle background texture (cover, low opacity)
 * Border   — ornamental frame rendered as inline SVG so that `primaryColor`
 *            and `accentColor` are applied directly to the SVG paths.
 *            (SVGs loaded via CSS background-image cannot receive dynamic
 *             colours from React, hence the inline approach.)
 */

interface DecoLayersProps {
   backgroundPattern: string;
   borderDecor: string;
   borderColorPrimary?: string;
   borderColorSecondary?: string;
   borderColorAccent?: string;
}

function BorderRenderer({
   borderDecor,
   primary,
   secondary,
   accent,
}: {
   borderDecor: string;
   primary: string;
   secondary: string;
   accent: string;
}) {
   switch (borderDecor) {
      case 'border-classic':
         return (
            <BorderClassic
               primary={primary}
               secondary={secondary}
               accent={accent}
            />
         );
      case 'border-elegant':
         return (
            <BorderElegant
               primary={primary}
               secondary={secondary}
               accent={accent}
            />
         );
      case 'border-modern':
         return (
            <BorderModern
               primary={primary}
               secondary={secondary}
               accent={accent}
            />
         );
      case 'border-decor-1':
         return (
            <BorderDecor1
               primary={primary}
               secondary={secondary}
               accent={accent}
            />
         );
      case 'border-decor-2':
         return (
            <BorderDecor2
               primary={primary}
               secondary={secondary}
               accent={accent}
            />
         );
      case 'border-minimal-1':
         return <BorderMinimal1 primary={primary} accent={accent} />;
      default:
         return null;
   }
}

export default function DecoLayers({
   backgroundPattern,
   borderDecor,
   borderColorPrimary = '#1e3a6e',
   borderColorSecondary = '#c9a64e',
   borderColorAccent = '#c9a64e',
}: DecoLayersProps) {
   return (
      <>
         {/* Background pattern — subtle texture behind all content */}
         {backgroundPattern && (
            <div
               aria-hidden
               style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url(/assets/images/certificate/${backgroundPattern}.svg)`,
                  backgroundSize: 'cover',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  opacity: 1,
                  pointerEvents: 'none',
                  zIndex: 0,
               }}
            />
         )}

         {/* Border decoration — inline SVG so colours update live */}
         {borderDecor && (
            <BorderRenderer
               borderDecor={borderDecor}
               primary={borderColorPrimary}
               secondary={borderColorSecondary}
               accent={borderColorAccent}
            />
         )}
      </>
   );
}
