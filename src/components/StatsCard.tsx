'use client';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  accent?: boolean;
}

export function StatsCard({ title, value, subtitle, accent }: StatsCardProps) {
  return (
    <div className="p-4 bg-bg-raised border border-border-default rounded-lg">
      <p className="text-xs text-text-secondary uppercase tracking-wider mb-1 font-medium">{title}</p>
      <p className={`text-2xl font-semibold text-text-primary tabular-nums ${accent ? 'text-accent' : ''}`}>{value}</p>
      {subtitle && <p className="text-xs text-text-tertiary mt-1">{subtitle}</p>}
    </div>
  );
}