/**
 * AdminDecorations — lightweight inline SVG decorations.
 * Mirrors the home-page decoration library (CircleRing, DotsGrid, StarBurst, CrossPlus)
 * but trimmed to only what the admin hero needs. All decorations are aria-hidden.
 */
import { memo } from 'react';

function CircleRing({ size = 80, color = '#3EC878' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="36" stroke={color} strokeWidth="2" strokeDasharray="6 8" />
    </svg>
  );
}

function DotsGrid({
  cols = 5,
  rows = 5,
  size = 4,
  gap = 12,
  color = '#4A3D8F',
}: {
  cols?: number;
  rows?: number;
  size?: number;
  gap?: number;
  color?: string;
}) {
  const dots = Array.from({ length: cols * rows });
  return (
    <svg
      width={cols * (size + gap) - gap}
      height={rows * (size + gap) - gap}
      viewBox={`0 0 ${cols * (size + gap) - gap} ${rows * (size + gap) - gap}`}
      fill="none"
      aria-hidden="true"
    >
      {dots.map((_, i) => {
        const x = (i % cols) * (size + gap);
        const y = Math.floor(i / cols) * (size + gap);
        return <circle key={i} cx={x + size / 2} cy={y + size / 2} r={size / 2} fill={color} />;
      })}
    </svg>
  );
}

function StarBurst({ size = 30, color = '#3EC878' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path
        d="M15 0L17.5 12.5L30 15L17.5 17.5L15 30L12.5 17.5L0 15L12.5 12.5L15 0Z"
        fill={color}
      />
    </svg>
  );
}

function CrossPlus({ size = 26, color = '#4A3D8F' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M13 0V26M0 13H26" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const AdminDecorations = memo(function AdminDecorations({styles}: {styles: Record<string, string>}) {
  return (
    <>
      <div className={`${styles.decoRingTop}`} aria-hidden="true">
        <CircleRing size={80} color="#3EC878" />
      </div>
      <div className={`${styles.decoRingBottom}`} aria-hidden="true">
        <CircleRing size={56} color="#4A3D8F" />
      </div>
      <div className={`${styles.decoDotsGreen}`} aria-hidden="true">
        <DotsGrid color="#3EC878" cols={5} rows={5} />
      </div>
      <div className={`${styles.decoDotsPurple}`} aria-hidden="true">
        <DotsGrid color="#4A3D8F" cols={4} rows={4} />
      </div>
      <div className={`${styles.decoStar}`} aria-hidden="true">
        <StarBurst size={28} color="#3EC878" />
      </div>
      <div className={`${styles.decoCross}`} aria-hidden="true">
        <CrossPlus size={30} color="#4A3D8F" />
      </div>
    </>
  );
});

export default AdminDecorations;