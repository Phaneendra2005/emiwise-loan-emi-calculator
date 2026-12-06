import { useMemo, useState } from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import LoanInput from './LoanInput';
import EMIResults from './EMIResults';
import AmortizationSchedule from './AmortizationSchedule';
import { calculateEMI, generateAmortizationSchedule } from '../utils/calculateEMI';
import { formatTenure } from '../utils/formatCurrency';
import {
  LOAN_LIMITS,
  RATE_LIMITS,
  TENURE_LIMITS,
  validateAllInputs,
} from '../utils/validation';

const TENURE_PRESETS = [
  { label: '1Y', months: 12 },
  { label: '3Y', months: 36 },
  { label: '5Y', months: 60 },
  { label: '10Y', months: 120 },
  { label: '20Y', months: 240 },
  { label: '30Y', months: 360 },
];

function parseWholeNumberOrNull(raw) {
  const trimmed = String(raw).trim();
  if (trimmed === '') return 0;
  if (!/^\d+$/.test(trimmed)) return Number.NaN;
  return Number(trimmed);
}

export default function LoanCalculator() {
  const [loanAmountRaw, setLoanAmountRaw] = useState(String(LOAN_LIMITS.DEFAULT));
  const [interestRateRaw, setInterestRateRaw] = useState(String(RATE_LIMITS.DEFAULT));
  const [yearsRaw, setYearsRaw] = useState(String(Math.floor(TENURE_LIMITS.DEFAULT_MONTHS / 12)));
  const [monthsRaw, setMonthsRaw] = useState(String(TENURE_LIMITS.DEFAULT_MONTHS % 12));

  const [lastValidLoan, setLastValidLoan] = useState(LOAN_LIMITS.DEFAULT);
  const [lastValidRate, setLastValidRate] = useState(RATE_LIMITS.DEFAULT);
  const [lastValidTenure, setLastValidTenure] = useState(TENURE_LIMITS.DEFAULT_MONTHS);

  const computedTotalMonths = useMemo(() => {
    const y = parseWholeNumberOrNull(yearsRaw);
    const m = parseWholeNumberOrNull(monthsRaw);
    if (!Number.isFinite(y) || !Number.isFinite(m)) {
      return Number.NaN;
    }
    if (yearsRaw.trim() === '' && monthsRaw.trim() === '') {
      return '';
    }
    return y * 12 + m;
  }, [yearsRaw, monthsRaw]);

  const validation = useMemo(
    () =>
      validateAllInputs({
        loanAmount: loanAmountRaw,
        interestRate: interestRateRaw,
        tenureMonths: computedTotalMonths,
      }),
    [loanAmountRaw, interestRateRaw, computedTotalMonths]
  );

  const sliderLoanValue = validation.values.loanAmount ?? lastValidLoan;
  const sliderRateValue = validation.values.interestRate ?? lastValidRate;
  const sliderTenureValue = validation.values.tenureMonths ?? lastValidTenure;

  const tenureProgress =
    ((sliderTenureValue - TENURE_LIMITS.MIN_MONTHS) /
      (TENURE_LIMITS.MAX_MONTHS - TENURE_LIMITS.MIN_MONTHS)) *
    100;

  const result = useMemo(() => {
    if (!validation.isValid) {
      return null;
    }
    return calculateEMI(
      validation.values.loanAmount,
      validation.values.interestRate,
      validation.values.tenureMonths
    );
  }, [validation]);

  const schedule = useMemo(() => {
    if (!validation.isValid) {
      return [];
    }
    return generateAmortizationSchedule(
      validation.values.loanAmount,
      validation.values.interestRate,
      validation.values.tenureMonths
    );
  }, [validation]);

  const handleLoanInputChange = (val) => {
    setLoanAmountRaw(val);
    const check = validateAllInputs({
      loanAmount: val,
      interestRate: interestRateRaw,
      tenureMonths: computedTotalMonths,
    });
    if (check.values.loanAmount !== null) {
      setLastValidLoan(check.values.loanAmount);
    }
  };

  const handleLoanSliderChange = (val) => {
    setLoanAmountRaw(String(val));
    setLastValidLoan(val);
  };

  const handleRateInputChange = (val) => {
    setInterestRateRaw(val);
    const check = validateAllInputs({
      loanAmount: loanAmountRaw,
      interestRate: val,
      tenureMonths: computedTotalMonths,
    });
    if (check.values.interestRate !== null) {
      setLastValidRate(check.values.interestRate);
    }
  };

  const handleRateSliderChange = (val) => {
    setInterestRateRaw(String(val));
    setLastValidRate(val);
  };

  const syncTenureFromMonths = (totalMonths) => {
    const clamped = Math.min(
      TENURE_LIMITS.MAX_MONTHS,
      Math.max(TENURE_LIMITS.MIN_MONTHS, Math.round(totalMonths))
    );
    setYearsRaw(String(Math.floor(clamped / 12)));
    setMonthsRaw(String(clamped % 12));
    setLastValidTenure(clamped);
  };

  const handleYearsChange = (val) => {
    setYearsRaw(val);
    const y = parseWholeNumberOrNull(val);
    const m = parseWholeNumberOrNull(monthsRaw);
    if (Number.isFinite(y) && Number.isFinite(m)) {
      const total = y * 12 + m;
      if (total >= TENURE_LIMITS.MIN_MONTHS && total <= TENURE_LIMITS.MAX_MONTHS) {
        setLastValidTenure(total);
      }
    }
  };

  const handleMonthsChange = (val) => {
    setMonthsRaw(val);
    const y = parseWholeNumberOrNull(yearsRaw);
    const m = parseWholeNumberOrNull(val);
    if (Number.isFinite(y) && Number.isFinite(m)) {
      const total = y * 12 + m;
      if (total >= TENURE_LIMITS.MIN_MONTHS && total <= TENURE_LIMITS.MAX_MONTHS) {
        setLastValidTenure(total);
      }
    }
  };

  const handleReset = () => {
    setLoanAmountRaw(String(LOAN_LIMITS.DEFAULT));
    setInterestRateRaw(String(RATE_LIMITS.DEFAULT));
    setYearsRaw(String(Math.floor(TENURE_LIMITS.DEFAULT_MONTHS / 12)));
    setMonthsRaw(String(TENURE_LIMITS.DEFAULT_MONTHS % 12));
    setLastValidLoan(LOAN_LIMITS.DEFAULT);
    setLastValidRate(RATE_LIMITS.DEFAULT);
    setLastValidTenure(TENURE_LIMITS.DEFAULT_MONTHS);
  };

  const handleDownloadCSV = () => {
    if (!result || schedule.length === 0) {
      return;
    }

    const lines = [
      ['EMIWISE Loan Summary'],
      ['Loan Amount (INR)', result.principal.toFixed(2)],
      ['Annual Interest Rate (%)', result.annualRate.toFixed(2)],
      ['Loan Tenure (Months)', String(result.tenureMonths)],
      ['Monthly EMI (INR)', result.emi.toFixed(2)],
      ['Total Interest Payable (INR)', result.totalInterest.toFixed(2)],
      ['Total Payment (INR)', result.totalPayment.toFixed(2)],
      [],
      [
        'Month',
        'Opening Balance (INR)',
        'Monthly EMI (INR)',
        'Principal Paid (INR)',
        'Interest Paid (INR)',
        'Remaining Balance (INR)',
      ],
      ...schedule.map((row) => [
        String(row.month),
        row.openingBalance.toFixed(2),
        row.emi.toFixed(2),
        row.principalPaid.toFixed(2),
        row.interestPaid.toFixed(2),
        row.remainingBalance.toFixed(2),
      ]),
    ];

    const csvContent = lines.map((cols) => cols.join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `emiwise-loan-summary-${result.tenureMonths}m.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="calculator-section" id="calculator">
      <div className="container">
        <div className="calculator-grid">
          {/* LEFT SIDE — LOAN CONFIGURATION */}
          <div className="panel-card config-panel">
            <div className="panel-header">
              <div>
                <h2 className="panel-title">Loan configuration</h2>
                <p className="panel-subtitle">Adjust amount, interest rate, and repayment tenure</p>
              </div>
              <button
                type="button"
                className="btn-ghost"
                onClick={handleReset}
                aria-label="Reset calculator to default values"
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <LoanInput
              id="loan-amount"
              label="Loan Amount"
              value={loanAmountRaw}
              sliderValue={sliderLoanValue}
              min={LOAN_LIMITS.MIN}
              max={LOAN_LIMITS.MAX}
              step={LOAN_LIMITS.STEP}
              prefix="₹"
              minLabel="₹1,000"
              maxLabel="₹10 Cr"
              error={validation.errors.loanAmount}
              formatOnBlur
              inputMode="numeric"
              onInputChange={handleLoanInputChange}
              onSliderChange={handleLoanSliderChange}
            />

            <LoanInput
              id="interest-rate"
              label="Interest Rate (p.a.)"
              value={interestRateRaw}
              sliderValue={sliderRateValue}
              min={RATE_LIMITS.MIN}
              max={RATE_LIMITS.MAX}
              step={RATE_LIMITS.STEP}
              suffix="%"
              minLabel="0%"
              maxLabel="36%"
              error={validation.errors.interestRate}
              inputMode="decimal"
              onInputChange={handleRateInputChange}
              onSliderChange={handleRateSliderChange}
            />

            <div className="input-group">
              <div className="input-header">
                <span className="input-label">Loan Tenure</span>
                <span className="tenure-badge tabular-nums">
                  {validation.values.tenureMonths
                    ? `${formatTenure(validation.values.tenureMonths)} (${validation.values.tenureMonths} mo)`
                    : 'Invalid tenure'}
                </span>
              </div>

              <div className="tenure-inputs-row">
                <div className={`tenure-subinput${validation.errors.tenureMonths ? ' has-error' : ''}`}>
                  <label htmlFor="tenure-years" className="sr-only">
                    Loan tenure years
                  </label>
                  <input
                    id="tenure-years"
                    type="text"
                    inputMode="numeric"
                    className="tabular-nums"
                    value={yearsRaw}
                    aria-invalid={Boolean(validation.errors.tenureMonths)}
                    aria-describedby={validation.errors.tenureMonths ? 'tenure-error' : undefined}
                    onChange={(e) => handleYearsChange(e.target.value)}
                  />
                  <span className="tenure-unit" aria-hidden="true">
                    Years
                  </span>
                </div>

                <div className={`tenure-subinput${validation.errors.tenureMonths ? ' has-error' : ''}`}>
                  <label htmlFor="tenure-months" className="sr-only">
                    Loan tenure months
                  </label>
                  <input
                    id="tenure-months"
                    type="text"
                    inputMode="numeric"
                    className="tabular-nums"
                    value={monthsRaw}
                    aria-invalid={Boolean(validation.errors.tenureMonths)}
                    aria-describedby={validation.errors.tenureMonths ? 'tenure-error' : undefined}
                    onChange={(e) => handleMonthsChange(e.target.value)}
                  />
                  <span className="tenure-unit" aria-hidden="true">
                    Months
                  </span>
                </div>
              </div>

              <div className="slider-wrap">
                <input
                  type="range"
                  className="range-slider"
                  aria-label="Loan tenure in months"
                  min={TENURE_LIMITS.MIN_MONTHS}
                  max={TENURE_LIMITS.MAX_MONTHS}
                  step={1}
                  value={sliderTenureValue}
                  style={{ '--progress': `${tenureProgress}%` }}
                  onChange={(e) => syncTenureFromMonths(Number(e.target.value))}
                />
                <div className="slider-bounds">
                  <span>1 month</span>
                  <span>30 years</span>
                </div>
              </div>

              <div className="tenure-presets" role="group" aria-label="Quick tenure presets">
                {TENURE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    className={`preset-btn${
                      validation.values.tenureMonths === preset.months ? ' is-active' : ''
                    }`}
                    onClick={() => syncTenureFromMonths(preset.months)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {validation.errors.tenureMonths && (
                <p id="tenure-error" className="field-error" role="alert">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{validation.errors.tenureMonths}</span>
                </p>
              )}
            </div>
          </div>

          {/* RIGHT SIDE — RESULTS */}
          <EMIResults
            result={result}
            isValid={validation.isValid}
            onDownloadCSV={handleDownloadCSV}
          />
        </div>

        {/* AMORTIZATION SCHEDULE */}
        {validation.isValid && schedule.length > 0 && (
          <AmortizationSchedule schedule={schedule} />
        )}
      </div>
    </section>
  );
}
