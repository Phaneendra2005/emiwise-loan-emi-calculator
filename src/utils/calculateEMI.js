/**
 * Calculates monthly EMI, total payment, total interest, and principal/interest split
 * using the standard reducing-balance EMI formula.
 *
 * Keeps full floating-point precision internally; callers should round only for display.
 *
 * @param {number} principal - Loan principal amount (> 0).
 * @param {number} annualRate - Annual interest rate percentage (>= 0).
 * @param {number} tenureMonths - Total number of monthly installments (>= 1).
 * @returns {{
 *   emi: number,
 *   totalPayment: number,
 *   totalInterest: number,
 *   principal: number,
 *   annualRate: number,
 *   tenureMonths: number,
 *   principalPercentage: number,
 *   interestPercentage: number
 * }}
 */
export function calculateEMI(principal, annualRate, tenureMonths) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(tenureMonths) ||
    principal <= 0 ||
    annualRate < 0 ||
    tenureMonths < 1
  ) {
    throw new RangeError(
      'Invalid inputs: principal must be > 0, annualRate >= 0, and tenureMonths >= 1.'
    );
  }

  const n = Math.round(tenureMonths);
  const monthlyRate = annualRate / 12 / 100;

  let emi;
  if (monthlyRate === 0) {
    emi = principal / n;
  } else {
    const growthFactor = Math.pow(1 + monthlyRate, n);
    if (!Number.isFinite(growthFactor)) {
      throw new RangeError('Calculation overflow: interest rate and tenure combination is too large.');
    }
    emi = (principal * monthlyRate * growthFactor) / (growthFactor - 1);
  }

  const totalPayment = emi * n;
  const totalInterest = Math.max(0, totalPayment - principal);
  const principalPercentage = totalPayment > 0 ? (principal / totalPayment) * 100 : 100;
  const interestPercentage = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  return {
    emi,
    totalPayment,
    totalInterest,
    principal,
    annualRate,
    tenureMonths: n,
    principalPercentage,
    interestPercentage,
  };
}

/**
 * Generates a month-by-month amortization schedule matching the EMI calculation.
 *
 * @param {number} principal - Loan principal amount (> 0).
 * @param {number} annualRate - Annual interest rate percentage (>= 0).
 * @param {number} tenureMonths - Total number of monthly installments (>= 1).
 * @returns {Array<{
 *   month: number,
 *   openingBalance: number,
 *   emi: number,
 *   principalPaid: number,
 *   interestPaid: number,
 *   remainingBalance: number
 * }>}
 */
export function generateAmortizationSchedule(principal, annualRate, tenureMonths) {
  const { emi } = calculateEMI(principal, annualRate, tenureMonths);
  const n = Math.round(tenureMonths);
  const monthlyRate = annualRate / 12 / 100;

  const schedule = [];
  let balance = principal;

  for (let month = 1; month <= n; month += 1) {
    const openingBalance = balance;
    const interestPaid = monthlyRate === 0 ? 0 : openingBalance * monthlyRate;

    let principalPaid;
    let remainingBalance;

    if (month === n) {
      // Settle final month cleanly so floating-point rounding doesn't leave +/- 0.0001
      principalPaid = openingBalance;
      remainingBalance = 0;
    } else {
      principalPaid = Math.min(openingBalance, emi - interestPaid);
      remainingBalance = Math.max(0, openingBalance - principalPaid);
    }

    schedule.push({
      month,
      openingBalance,
      emi: month === n ? principalPaid + interestPaid : emi,
      principalPaid,
      interestPaid,
      remainingBalance,
    });

    balance = remainingBalance;
  }

  return schedule;
}
