interface Props {
   primary?: string; // left accent bar (10 px, full height)
   secondary?: string; // thin secondary bar (4 px)
   accent?: string; // top-right decorative circle
}

export function BorderModern({
   primary = '#059669',
   secondary = '#d1fae5',
   accent = '#d1fae5',
}: Props) {
   return (
      <svg
         xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 960 679"
         style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 2,
            pointerEvents: 'none',
         }}
      >
         {/* Left accent bar — 10 px wide, full height */}
         <rect x="0" y="0" width="10" height="679" fill={primary} />

         {/* Thin secondary bar — 4 px, immediately right of the main bar */}
         <rect x="10" y="0" width="4" height="679" fill={secondary} />

         {/* Decorative circle — top-right corner, partially outside frame */}
         <circle cx="1000" cy="40" r="120" fill={accent} opacity="0.5" />
      </svg>
   );
}
