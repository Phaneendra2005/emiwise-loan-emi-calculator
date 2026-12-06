export const LOAN_LIMITS = {
  MIN: 1000,
  MAX: 100000000, // ₹10 crore
  STEP: 1000,
  DEFAULT: 1000000, // ₹10,00,000
};

export const RATE_LIMITS = {
  MIN: 0,
  MAX: 36,
  STEP: 0.1,
  DEFAULT: 8.5,
};

export const TENURE_LIMITS = {
  MIN_MONTHS: 1,
  MAX_MONTHS: 360, // 30 years
  DEFAULT_MONTHS: 60, // 5 years
};

/**
 * Parses a raw numeric string (stripping commas and whitespace).
 * Returns NaN if empty or invalid.
 *
 * @param {string|number} raw
 * @returns {number}
 */
export function parseNumericInput(raw) {
  if (typeof raw === 'number') {
    return raw;
  }
  if (typeof raw !== 'string') {
    return Number.NaN;
  }
  const cleaned = raw.replace(/,/g, '').trim();
  if (cleaned === '') {
    return Number.NaN;
  }
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return Number.NaN;
  }
  return Number(cleaned);
}

/**
 * Validates the loan amount.
 *
 * @param {string|number} rawValue
 * @returns {{ isValid: boolean, value: number|null, error: string|null }}
 */
export function validateLoanAmount(rawValue) {
  const str = String(rawValue ?? '').replace(/,/g, '').trim();
  if (str === '') {
    return { isValid: false, value: null, error: 'Please enter a loan amount.' };
  }
  const num = parseNumericInput(str);
  if (!Number.isFinite(num)) {
    return { isValid: false, value: null, error: 'Enter a valid numeric loan amount.' };
  }
  if (num < 0) {
    return { isValid: false, value: null, error: 'Loan amount cannot be negative.' };
  }
  if (num < LOAN_LIMITS.MIN) {
    return { isValid: false, value: null, error: 'Loan amount must be at least ₹1,000.' };
  }
  if (num > LOAN_LIMITS.MAX) {
    return {
      isValid: false,
      value: null,
      error: 'Loan amount cannot exceed ₹10,00,00,000 (₹10 crore).',
    };
  }
  return { isValid: true, value: num, error: null };
}

/**
 * Validates the annual interest rate.
 *
 * @param {string|number} rawValue
 * @returns {{ isValid: boolean, value: number|null, error: string|null }}
 */
export function validateInterestRate(rawValue) {
  const str = String(rawValue ?? '').trim();
  if (str === '') {
    return { isValid: false, value: null, error: 'Please enter an annual interest rate.' };
  }
  const num = parseNumericInput(str);
  if (!Number.isFinite(num)) {
    return { isValid: false, value: null, error: 'Enter a valid interest rate.' };
  }
  if (num < RATE_LIMITS.MIN) {
    return { isValid: false, value: null, error: 'Interest rate cannot be negative.' };
  }
  if (num > RATE_LIMITS.MAX) {
    return { isValid: false, value: null, error: 'Interest rate cannot exceed 36% per annum.' };
  }
  return { isValid: true, value: num, error: null };
}

/**
 * Validates the loan tenure in total months.
 *
 * @param {string|number} rawMonths
 * @returns {{ isValid: boolean, value: number|null, error: string|null }}
 */
export function validateTenure(rawMonths) {
  const str = String(rawMonths ?? '').trim();
  if (str === '') {
    return { isValid: false, value: null, error: 'Please enter a loan tenure.' };
  }
  const num = parseNumericInput(str);
  if (!Number.isFinite(num) || !Number.isInteger(num)) {
    return { isValid: false, value: null, error: 'Loan tenure must be a whole number of months.' };
  }
  if (num < TENURE_LIMITS.MIN_MONTHS) {
    return { isValid: false, value: null, error: 'Loan tenure must be at least 1 month.' };
  }
  if (num > TENURE_LIMITS.MAX_MONTHS) {
    return {
      isValid: false,
      value: null,
      error: 'Loan tenure cannot exceed 360 months (30 years).',
    };
  }
  return { isValid: true, value: num, error: null };
}

/**
 * Validates all calculator inputs together.
 *
 * @param {{ loanAmount: string|number, interestRate: string|number, tenureMonths: string|number }} inputs
 * @returns {{
 *   isValid: boolean,
 *   errors: { loanAmount: string|null, interestRate: string|null, tenureMonths: string|null },
 *   values: { loanAmount: number|null, interestRate: number|null, tenureMonths: number|null }
 * }}
 */
export function validateAllInputs(inputs) {
  const loan = validateLoanAmount(inputs.loanAmount);
  const rate = validateInterestRate(inputs.interestRate);
  const tenure = validateTenure(inputs.tenureMonths);

  return {
    isValid: loan.isValid && rate.isValid && tenure.isValid,
    errors: {
      loanAmount: loan.error,
      interestRate: rate.error,
      tenureMonths: tenure.error,
    },
    values: {
      loanAmount: loan.value,
      interestRate: rate.value,
      tenureMonths: tenure.value,
    },
  };
}
