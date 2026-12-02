interface Props {
   color?: string;
   width?: number | string;
   height?: number;
   style?: React.CSSProperties;
}

/**
 * Elegant decorative divider — gradient lines fading in/out around a
 * four-pointed star. Mirrors the ElegantTemplate inline divider but as a
 * self-contained SVG for crisp PDF rendering.
 *
 * Usage:
 *   <OrnamentDivider2 color={c.primary} width="60%" height={24} />
 */
export function OrnamentDivider2({
   color = '#c9952a',
   width = '100%',
   height = 24,
   style = { display: 'block' },
}: Props) {
   // Geometry (viewBox: 0 0 200 24)
   const cx = 100;
   const cy = 12;
   const R = 8; // star tip radius — small and delicate like the ✦ glyph
   const r = 1.8; // concave waist radius
   const sin45 = Math.SQRT2 / 2;
   const rsin = r * sin45;
   const gap = 6; // space between star tip and line end

   const pts = [
      [cx, cy - R], // top
      [cx + rsin, cy - rsin], // top-right waist
      [cx + R, cy], // right
      [cx + rsin, cy + rsin], // bottom-right waist
      [cx, cy + R], // bottom
      [cx - rsin, cy + rsin], // bottom-left waist
      [cx - R, cy], // left
      [cx - rsin, cy - rsin], // top-left waist
   ]
      .map(([x, y]) => `${x},${y}`)
      .join(' ');

   const lineEnd = cx - R - gap; // where left line ends   (≈86)
   const lineStart = cx + R + gap; // where right line starts (≈114)

   return (
      <svg
         viewBox="0 0 200 24"
         xmlns="http://www.w3.org/2000/svg"
         style={{ width, height, display: 'block', ...style }}
         aria-hidden
      >
         <defs>
            {/* Left line: transparent → color */}
            <linearGradient id="odv2-grad-left" x1="0" y1="0" x2="1" y2="0">
               <stop offset="0" stopColor={color} stopOpacity="0" />
               <stop offset="1" stopColor={color} stopOpacity="1" />
            </linearGradient>
            {/* Right line: color → transparent */}
            <linearGradient id="odv2-grad-right" x1="0" y1="0" x2="1" y2="0">
               <stop offset="0" stopColor={color} stopOpacity="1" />
               <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
         </defs>

         {/* Left gradient line */}
         <rect
            x="0"
            y={cy - 0.5}
            width={lineEnd}
            height="1"
            fill="url(#odv2-grad-left)"
         />

         {/* Four-pointed star */}
         <polygon points={pts} fill={color} />

         {/* Right gradient line */}
         <rect
            x={lineStart}
            y={cy - 0.5}
            width={200 - lineStart}
            height="1"
            fill="url(#odv2-grad-right)"
         />
      </svg>
   );
}
