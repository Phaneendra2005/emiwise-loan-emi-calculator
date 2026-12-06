import { useState } from 'react';
import { AlertTriangle, Check, Copy, Download } from 'lucide-react';
import BreakdownChart from './BreakdownChart';
import {
  formatEMI,
  formatINR,
  formatPercentage,
  formatTenure,
} from '../utils/formatCurrency';

export default function EMIResults({ result, isValid, onDownloadCSV }) {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    if (!isValid || !result) {
      return;
    }

    const summaryText = [
      'EMIWISE — Loan Summary',
      `Loan Amount: ${formatINR(result.principal)}`,
      `Interest Rate: ${result.annualRate}% p.a.`,
      `Loan Tenure: ${formatTenure(result.tenureMonths)} (${result.tenureMonths} months)`,
      `Monthly EMI: ${formatEMI(result.emi)}`,
      `Total Interest Payable: ${formatINR(result.totalInterest)}`,
      `Total Repayment: ${formatINR(result.totalPayment)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section className="panel-card results-panel" aria-label="EMI calculation results">
      <div className="results-hero">
        <p className="results-eyebrow">Your estimated monthly payment</p>
        <div className="emi-display tabular-nums" aria-live="polite">
          {isValid && result ? (
            <>
              <span className="emi-display-accent">
                {formatEMI(result.emi).slice(0, 1)}
              </span>
              <span>{formatEMI(result.emi).slice(1)}</span>
            </>
          ) : (
            '—'
          )}
        </div>

        <div className="summary-strip">
          <div>
            <div className="summary-item-label">Loan Amount</div>
            <div className="summary-item-value tabular-nums">
              {isValid && result ? formatINR(result.principal) : '—'}
            </div>
          </div>
          <div>
            <div className="summary-item-label">Interest Rate</div>
            <div className="summary-item-value tabular-nums">
              {isValid && result ? `${result.annualRate}% p.a.` : '—'}
            </div>
          </div>
          <div>
            <div className="summary-item-label">Tenure</div>
            <div className="summary-item-value tabular-nums">
              {isValid && result ? formatTenure(result.tenureMonths) : '—'}
            </div>
          </div>
        </div>
      </div>

      <div className="results-body">
        {!isValid || !result ? (
          <div className="invalid-notice" role="status">
            <AlertTriangle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Adjust loan inputs to view your breakdown.</strong>
              <div>
                Please resolve the highlighted validation message on the left to calculate an
                accurate EMI and repayment schedule.
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="breakdown-grid">
              <div className="metrics-list">
                <div className="metric-row">
                  <div className="metric-label-group">
                    <span className="legend-swatch swatch-principal" aria-hidden="true" />
                    <span className="metric-label">Principal Amount</span>
                    <span className="metric-pct tabular-nums">
                      ({formatPercentage(result.principalPercentage)})
                    </span>
                  </div>
                  <span className="metric-value tabular-nums">
                    {formatINR(result.principal)}
                  </span>
                </div>

                <div className="metric-row">
                  <div className="metric-label-group">
                    <span className="legend-swatch swatch-interest" aria-hidden="true" />
                    <span className="metric-label">Total Interest Payable</span>
                    <span className="metric-pct tabular-nums">
                      ({formatPercentage(result.interestPercentage)})
                    </span>
                  </div>
                  <span className="metric-value tabular-nums">
                    {formatINR(result.totalInterest)}
                  </span>
                </div>

                <div className="metric-row is-total">
                  <div className="metric-label-group">
                    <span className="legend-swatch swatch-total" aria-hidden="true" />
                    <span className="metric-label">Total Payment</span>
                  </div>
                  <span className="metric-value tabular-nums">
                    {formatINR(result.totalPayment)}
                  </span>
                </div>
              </div>

              <BreakdownChart
                principalPercentage={result.principalPercentage}
                interestPercentage={result.interestPercentage}
              />
            </div>

            <div className="results-actions">
              <button
                type="button"
                className={`btn-primary${copied ? ' is-success' : ''}`}
                onClick={handleCopySummary}
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copied ? 'Summary copied' : 'Copy summary'}</span>
              </button>

              <button type="button" className="btn-secondary" onClick={onDownloadCSV}>
                <Download size={16} aria-hidden="true" />
                <span>Download CSV</span>
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
