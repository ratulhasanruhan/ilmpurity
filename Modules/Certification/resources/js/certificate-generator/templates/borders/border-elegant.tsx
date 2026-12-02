interface Props {
   primary?: string; // outer frame rect
   secondary?: string; // inner frame rect
   accent?: string; // 8-pointed stars + diamond side ornaments
}

export function BorderElegant({
   primary = '#c9952a',
   secondary = '#e8c87a',
   accent = '#c9952a',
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
            <symbol id="be-star8" viewBox="-10 -10 20 20">
               <path
                  d="M 0,-9 L 1.5,-3.6 L 6.4,-6.4 L 3.6,-1.5 L 9,0 L 3.6,1.5 L 6.4,6.4 L 1.5,3.6 L 0,9 L -1.5,3.6 L -6.4,6.4 L -3.6,1.5 L -9,0 L -3.6,-1.5 L -6.4,-6.4 L -1.5,-3.6 Z"
                  fill={accent}
               />
            </symbol>
            <symbol id="be-diamond" viewBox="-5 -5 10 10">
               <path d="M 0,-4.5 L 4.5,0 L 0,4.5 L -4.5,0 Z" fill={accent} />
            </symbol>
         </defs>

         {/* Outer border */}
         <rect
            x="15"
            y="15"
            width="930"
            height="649"
            fill="none"
            stroke={primary}
            strokeWidth="2"
         />

         {/* Inner border */}
         <rect
            x="21"
            y="21"
            width="918"
            height="637"
            fill="none"
            stroke={secondary}
            strokeWidth="1"
         />

         {/* Corner 8-pointed stars */}
         <use href="#be-star8" x="10" y="10" width="20" height="20" />
         <use href="#be-star8" x="930" y="10" width="20" height="20" />
         <use href="#be-star8" x="10" y="649" width="20" height="20" />
         <use href="#be-star8" x="930" y="649" width="20" height="20" />

         {/* Mid-side diamond accents */}
         <use href="#be-diamond" x="475" y="10" width="10" height="10" />
         <use href="#be-diamond" x="475" y="659" width="10" height="10" />
         <use href="#be-diamond" x="10" y="334" width="10" height="10" />
         <use href="#be-diamond" x="935" y="334" width="10" height="10" />
      </svg>
   );
}
