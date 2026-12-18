import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { RiskLevel } from '../../types';

const RISK_STYLES: Record<
  RiskLevel,
  {
    label: string;
    classes: string;
    Icon: typeof CheckCircle2;
  }
> = {
  LOW: {
    label: 'LOW RISK',
    classes:
      'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    Icon: CheckCircle2,
  },
  MEDIUM: {
    label: 'MEDIUM RISK',
    classes: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    Icon: AlertTriangle,
  },
  HIGH: {
    label: 'HIGH RISK',
    classes: 'border-red-400/35 bg-red-400/12 text-red-300',
    Icon: ShieldAlert,
  },
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  const config = RISK_STYLES[level] || RISK_STYLES.MEDIUM;
  const Icon = config.Icon;

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide',
        config.classes,
      ].join(' ')}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}
