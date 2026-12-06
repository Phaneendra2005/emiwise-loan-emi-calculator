import { formatPercentage } from '../utils/formatCurrency';

export default function BreakdownChart({ principalPercentage, interestPercentage }) {
  const size = 152;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const safePrincipalPct = Math.min(100, Math.max(0, principalPercentage));
  const safeInterestPct = Math.min(100, Math.max(0, interestPercentage));

  const principalDash = (safePrincipalPct / 100) * circumference;
  const interestDash = (safeInterestPct / 100) * circumference;

  return (
    <div className="chart-container">
      <div className="donut-wrap">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={`Principal ${formatPercentage(safePrincipalPct)} and Interest ${formatPercentage(
            safeInterestPct
          )} of total repayment`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E8EAF0"
            strokeWidth={strokeWidth}
          />
          {/* Principal segment */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#111827"
            strokeWidth={strokeWidth}
            strokeDasharray={`${principalDash} ${circumference}`}
            strokeLinecap="butt"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
          {/* Interest segment */}
          {safeInterestPct > 0 && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#B68C55"
              strokeWidth={strokeWidth}
              strokeDasharray={`${interestDash} ${circumference}`}
              strokeDashoffset={-principalDash}
              strokeLinecap="butt"
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          )}
        </svg>

        <div className="donut-center">
          <span className="donut-center-label">Principal</span>
          <span className="donut-center-value tabular-nums">
            {formatPercentage(safePrincipalPct)}
          </span>
        </div>
      </div>

      <div className="chart-legend" aria-hidden="true">
        <span className="legend-item">
          <span className="legend-swatch swatch-principal" />
          <span>Principal</span>
        </span>
        <span className="legend-item">
          <span className="legend-swatch swatch-interest" />
          <span>Interest</span>
        </span>
      </div>
    </div>
  );
}
