import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { formatIndianNumber } from '../utils/formatCurrency';

export default function LoanInput({
  id,
  label,
  value,
  sliderValue,
  min,
  max,
  step,
  prefix,
  suffix,
  minLabel,
  maxLabel,
  error,
  formatOnBlur = false,
  inputMode = 'decimal',
  onInputChange,
  onSliderChange,
}) {
  const [isFocused, setIsFocused] = useState(false);

  const clampedSlider = Math.min(max, Math.max(min, Number.isFinite(sliderValue) ? sliderValue : min));
  const progress = max > min ? ((clampedSlider - min) / (max - min)) * 100 : 0;

  const displayValue = (() => {
    if (isFocused || !formatOnBlur) {
      return value;
    }
    const raw = String(value).replace(/,/g, '').trim();
    const num = Number(raw);
    if (raw !== '' && Number.isFinite(num) && num >= 0) {
      return formatIndianNumber(num);
    }
    return value;
  })();

  const errorId = `${id}-error`;

  return (
    <div className="input-group">
      <div className="input-header">
        <label htmlFor={id} className="input-label">
          {label}
        </label>

        <div className={`input-box${error ? ' has-error' : ''}`}>
          {prefix && (
            <span className="input-affix" aria-hidden="true">
              {prefix}
            </span>
          )}
          <input
            id={id}
            type="text"
            inputMode={inputMode}
            className="input-field tabular-nums"
            value={displayValue}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(e) => onInputChange(e.target.value)}
          />
          {suffix && (
            <span className="input-affix" aria-hidden="true">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <div className="slider-wrap">
        <input
          type="range"
          className="range-slider"
          aria-label={`${label} slider`}
          min={min}
          max={max}
          step={step}
          value={clampedSlider}
          style={{ '--progress': `${progress}%` }}
          onChange={(e) => onSliderChange(Number(e.target.value))}
        />
        <div className="slider-bounds">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      </div>

      {error && (
        <p id={errorId} className="field-error" role="alert">
          <AlertCircle size={15} aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
