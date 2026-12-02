interface Props {
   color?: string;
   width?: number | string;
   /** Height of the SVG canvas. The lines sit at the vertical centre. */
   height?: number;
   style?: React.CSSProperties;
}

/**
 * Decorative horizontal divider — two lines flanking a four-pointed star ornament.
 * Mirrors the inline div/span divider used inside the certificate templates,
 * but as a self-contained SVG so it scales cleanly and renders crisp in the PDF.
 *
 * Usage:
 *   <OrnamentDivider color={c.accent} width="60%" />
 */
export function OrnamentDivider({
   color = '#c9a64e',
   width = '100%',
   height = 20,
   style = { display: 'block' },
}: Props) {
   // Star geometry — four-pointed star centred at (100, 50) in a 200×100 viewBox.
   // Outer radius R drives the four tips; inner radius r drives the concave waist.
   const cx = 100;
   const cy = 50;
   const R = 22; // tip length
   const r = 5; // waist radius (tighter → sharper / more elongated star)
   const sin45 = Math.SQRT2 / 2;

   // 8 vertices: alternating outer tip → inner waist, starting from top tip
   const pts = [
      [cx, cy - R], // top
      [cx + r * sin45, cy - r * sin45], // top-right waist
      [cx + R, cy], // right
      [cx + r * sin45, cy + r * sin45], // bottom-right waist
      [cx, cy + R], // bottom
      [cx - r * sin45, cy + r * sin45], // bottom-left waist
      [cx - R, cy], // left
      [cx - r * sin45, cy - r * sin45], // top-left waist
   ]
      .map(([x, y]) => `${x},${y}`)
      .join(' ');

   // Gap between line end and star tip (in viewBox units)
   const gap = 10;

   return (
      <svg
         viewBox="0 0 200 100"
         xmlns="http://www.w3.org/2000/svg"
         style={{ width, height, ...style }}
         aria-hidden
      >
         {/* Left line */}
         <line
            x1="0"
            y1={cy}
            x2={cx - R - gap}
            y2={cy}
            stroke={color}
            strokeWidth="2"
         />

         {/* Four-pointed star */}
         <polygon points={pts} fill={color} />

         {/* Right line */}
         <line
            x1={cx + R + gap}
            y1={cy}
            x2="200"
            y2={cy}
            stroke={color}
            strokeWidth="2"
         />
      </svg>
   );
}
