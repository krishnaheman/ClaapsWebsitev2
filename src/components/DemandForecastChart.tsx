interface DemandForecastChartProps {
  className?: string;
}

const historical = [
  { label: 'W1', value: 420 },
  { label: 'W2', value: 465 },
  { label: 'W3', value: 440 },
  { label: 'W4', value: 510 },
  { label: 'W5', value: 545 },
  { label: 'W6', value: 590 },
];

const forecast = [
  { label: 'W6', value: 590, low: 590, high: 590 },
  { label: 'W7', value: 630, low: 595, high: 665 },
  { label: 'W8', value: 685, low: 635, high: 735 },
  { label: 'W9', value: 720, low: 655, high: 785 },
];

const yTicks = [400, 500, 600, 700, 800];
const width = 560;
const height = 240;
const pad = { top: 18, right: 20, bottom: 32, left: 46 };
const plotW = width - pad.left - pad.right;
const plotH = height - pad.top - pad.bottom;

const allLabels = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9'];
const xPos = (index: number) => pad.left + (index / (allLabels.length - 1)) * plotW;
const yPos = (val: number) => pad.top + ((800 - val) / 400) * plotH;

export function DemandForecastChart({ className = '' }: DemandForecastChartProps) {
  const histPoints = historical.map((d, i) => `${xPos(i)},${yPos(d.value)}`).join(' ');
  const forePoints = forecast.map((d, i) => `${xPos(5 + i)},${yPos(d.value)}`).join(' ');
  const bandPoints = [
    ...forecast.map((d, i) => `${xPos(5 + i)},${yPos(d.high)}`),
    ...[...forecast]
      .reverse()
      .map((d, i) => `${xPos(5 + (forecast.length - 1 - i))},${yPos(d.low)}`),
  ].join(' ');

  return (
    <div className={`flex h-full w-full flex-col justify-between bg-surface p-5 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-navy-900">Weekly order demand (units)</p>
          <p className="text-[11px] text-ink-muted">
            Illustrative sample figures — not actual client data
          </p>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-medium text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-3.5 bg-navy-900" />
            Historical
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-3.5 border-t-2 border-dashed border-red-600" />
            Forecast
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-2 w-full flex-1 overflow-visible"
        role="img"
        aria-label="Illustrative weekly order demand chart showing historical orders from Week 1 to Week 6 and a forecast range from Week 6 to Week 9."
      >
        {yTicks.map((tick) => (
          <g key={tick}>
            <line
              x1={pad.left}
              y1={yPos(tick)}
              x2={width - pad.right}
              y2={yPos(tick)}
              stroke="#dce0ec"
              strokeWidth="1"
            />
            <text
              x={pad.left - 8}
              y={yPos(tick) + 4}
              textAnchor="end"
              className="fill-ink-muted text-[11px]"
            >
              {tick}
            </text>
          </g>
        ))}

        {allLabels.map((label, i) => (
          <text
            key={label}
            x={xPos(i)}
            y={height - 8}
            textAnchor="middle"
            className="fill-ink-muted text-[11px]"
          >
            {label}
          </text>
        ))}

        <polygon points={bandPoints} fill="#dc1420" fillOpacity="0.1" />
        <polyline
          fill="none"
          stroke="#0b0b78"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={histPoints}
        />
        <polyline
          fill="none"
          stroke="#dc1420"
          strokeWidth="2.5"
          strokeDasharray="5 4"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={forePoints}
        />
        {historical.map((d, i) => (
          <circle key={d.label} cx={xPos(i)} cy={yPos(d.value)} r="3.5" fill="#0b0b78" />
        ))}
        {forecast.slice(1).map((d, i) => (
          <circle key={d.label} cx={xPos(6 + i)} cy={yPos(d.value)} r="3.5" fill="#dc1420" />
        ))}
      </svg>
    </div>
  );
}
