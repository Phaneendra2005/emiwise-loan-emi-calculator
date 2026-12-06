const inrIntegerFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrDecimalFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const indianNumberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric amount in Indian Rupees (e.g. ₹10,00,000 or ₹8,333.33).
 *
 * @param {number} amount
 * @param {{ decimals?: number }} [options]
 * @returns {string}
 */
export function formatINR(amount, { decimals = 0 } = {}) {
  if (!Number.isFinite(amount)) {
    return '—';
  }
  return decimals === 2
    ? inrDecimalFormatter.format(amount)
    : inrIntegerFormatter.format(Math.round(amount));
}

/**
 * Formats an EMI value: shows 2 decimals when fractional precision matters
 * for smaller amounts or exact 0% cases, or rounded integer for standard display.
 *
 * @param {number} amount
 * @returns {string}
 */
export function formatEMI(amount) {
  if (!Number.isFinite(amount)) {
    return '—';
  }
  const hasMeaningfulCents = Math.abs(amount - Math.round(amount)) >= 0.005 && amount < 10000;
  return hasMeaningfulCents ? formatINR(amount, { decimals: 2 }) : formatINR(amount, { decimals: 0 });
}

/**
 * Formats a plain number with Indian comma grouping (e.g. 10,00,000).
 *
 * @param {number} value
 * @returns {string}
 */
export function formatIndianNumber(value) {
  if (!Number.isFinite(value)) {
    return '';
  }
  return indianNumberFormatter.format(Math.round(value));
}

/**
 * Formats a percentage value cleanly (e.g. 49.8%).
 *
 * @param {number} value
 * @param {number} [decimals=1]
 * @returns {string}
 */
export function formatPercentage(value, decimals = 1) {
  if (!Number.isFinite(value)) {
    return '0.0%';
  }
  return `${value.toFixed(decimals)}%`;
}

/**
 * Formats a tenure in total months as human-readable years and months.
 *
 * @param {number} totalMonths
 * @returns {string}
 */
export function formatTenure(totalMonths) {
  if (!Number.isFinite(totalMonths) || totalMonths < 1) {
    return '0 months';
  }
  const rounded = Math.round(totalMonths);
  const years = Math.floor(rounded / 12);
  const months = rounded % 12;

  const parts = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
  }
  return parts.join(' ');
}
