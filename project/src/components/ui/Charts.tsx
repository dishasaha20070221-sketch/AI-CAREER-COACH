interface ChartData { label: string; value: number; color?: string }

export function BarChart({ data, height = 180, color = '#3b82f6' }: { data: ChartData[]; height?: number; color?: string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex items-end justify-between gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={d.label} className="group flex flex-1 flex-col items-center gap-2">
          <div className="relative flex w-full flex-1 items-end justify-center">
            <div
              className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-brand-500/40 to-brand-500 transition-all duration-700 ease-out group-hover:from-brand-400 group-hover:to-accent-400"
              style={{ height: `${(d.value / max) * 100}%`, animationDelay: `${i * 80}ms` }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-ink-600 opacity-0 transition-opacity group-hover:opacity-100 dark:text-ink-300">
                {d.value}
              </div>
            </div>
          </div>
          <span className="text-[11px] font-medium text-ink-400">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function LineChart({ data, height = 180, color = '#3b82f6' }: { data: ChartData[]; height?: number; color?: string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const min = Math.min(...data.map((d) => d.value), 0);
  const range = max - min || 1;
  const w = 100;
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = 100 - ((d.value - min) / range) * 80 - 10;
    return { x, y, ...d };
  });
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${path} L ${w} 100 L 0 100 Z`;

  return (
    <div className="w-full" style={{ height }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={`area-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#area-${color.replace('#', '')})`} />
        <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {pts.map((p) => (
          <circle key={p.label} cx={p.x} cy={p.y} r="1.5" fill={color} vectorEffect="non-scaling-stroke" className="hover:r-3" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between">
        {data.map((d) => (
          <span key={d.label} className="text-[11px] font-medium text-ink-400">{d.label}</span>
        ))}
      </div>
    </div>
  );
}

export function DonutChart({ data, size = 160 }: { data: ChartData[]; size?: number }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex items-center gap-5">
      <svg viewBox="0 0 40 40" style={{ width: size, height: size }} className="-rotate-90">
        <circle cx="20" cy="20" r={radius} fill="none" stroke="currentColor" strokeWidth="5" className="text-ink-200/50 dark:text-ink-800" />
        {data.map((d) => {
          const len = (d.value / total) * circumference;
          const seg = (
            <circle
              key={d.label}
              cx="20" cy="20" r={radius} fill="none"
              stroke={d.color} strokeWidth="5"
              strokeDasharray={`${len} ${circumference - len}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
              className="transition-all duration-700"
            />
          );
          offset += len;
          return seg;
        })}
      </svg>
      <div className="space-y-1.5">
        {data.map((d) => (
          <div key={d.label} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
            <span className="text-xs font-medium text-ink-600 dark:text-ink-300">{d.label}</span>
            <span className="text-xs font-bold text-ink-700 dark:text-ink-200">{Math.round((d.value / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RadarChart({ data, size = 220 }: { data: { skill: string; value: number }[]; size?: number }) {
  const max = 100;
  const center = 50;
  const radius = 40;
  const angleStep = (2 * Math.PI) / data.length;

  const point = (i: number, val: number) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (val / max) * radius;
    return { x: center + r * Math.cos(angle), y: center + r * Math.sin(angle) };
  };

  const polygon = data.map((d, i) => {
    const p = point(i, d.value);
    return `${p.x},${p.y}`;
  }).join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 100 100" style={{ width: size, height: size }}>
        {[0.25, 0.5, 0.75, 1].map((r) => (
          <circle key={r} cx={center} cy={center} r={radius * r} fill="none" stroke="currentColor" strokeWidth="0.3" className="text-ink-300 dark:text-ink-700" />
        ))}
        {data.map((_, i) => {
          const p = point(i, max);
          return <line key={i} x1={center} y1={center} x2={p.x} y2={p.y} stroke="currentColor" strokeWidth="0.3" className="text-ink-300 dark:text-ink-700" />;
        })}
        <polygon points={polygon} fill="rgba(59,130,246,0.2)" stroke="#3b82f6" strokeWidth="1" />
        {data.map((d, i) => {
          const p = point(i, d.value);
          return <circle key={d.skill} cx={p.x} cy={p.y} r="1.5" fill="#06b6d4" />;
        })}
        {data.map((d, i) => {
          const p = point(i, max * 1.18);
          return (
            <text key={d.skill} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" fontSize="4" className="fill-ink-500 dark:fill-ink-400 font-semibold">
              {d.skill}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

export function Sparkline({ data, color = '#10b981', width = 80, height = 28 }: { data: number[]; color?: string; width?: number; height?: number }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
