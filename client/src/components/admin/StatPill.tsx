/**
 * StatPill — small stat card with icon chip + big number + small label.
 * Mirrors the .imageStatPill from the home page ImageShowcase.
 */
import { memo, ReactNode } from 'react';

interface StatPillProps {
  icon: ReactNode;
  iconBg: string;
  num: string | number;
  label: string;
}

const StatPill = memo(function StatPill({ icon, iconBg, num, label }: StatPillProps) {
  return (
    <div className="stat-pill">
      <div className="stat-pill-icon" style={{ background: iconBg }}>
        {icon}
      </div>
      <div>
        <div className="stat-pill-num">{num}</div>
        <div className="stat-pill-label">{label}</div>
      </div>
    </div>
  );
});

export default StatPill;
