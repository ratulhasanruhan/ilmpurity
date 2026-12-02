interface Props {
   primary?: string; // outer frame rect
   secondary?: string; // inner frame rect
   accent?: string; // star ornaments
}

export function BorderClassic({
   primary = '#1e3a6e',
   secondary = '#c9a64e',
   accent = '#c9a64e',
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
            zIndex: 20,
            pointerEvents: 'none',
         }}
      >
         <defs>
            <symbol id="bc-star4" viewBox="-13 -13 26 26">
               <path
                  d="M 0,-12 L 5,-5 L 12,0 L 5,5 L 0,12 L -5,5 L -12,0 L -5,-5 Z"
                  fill={accent}
               />
            </symbol>
         </defs>

         {/* Outer border */}
         <rect
            x="17"
            y="17"
            width="926"
            height="645"
            fill="none"
            stroke={primary}
            strokeWidth="3"
         />

         {/* Inner border */}
         <rect
            x="25"
            y="25"
            width="910"
            height="629"
            fill="none"
            stroke={secondary}
            strokeWidth="1"
         />

         {/* Corner star ornaments */}
         <use href="#bc-star4" x="13" y="13" width="26" height="26" />
         <use href="#bc-star4" x="921" y="13" width="26" height="26" />
         <use href="#bc-star4" x="13" y="640" width="26" height="26" />
         <use href="#bc-star4" x="921" y="640" width="26" height="26" />
      </svg>
   );
}
