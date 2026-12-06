import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateEMI, generateAmortizationSchedule } from '../src/utils/calculateEMI.js';
import { formatEMI, formatINR, formatTenure } from '../src/utils/formatCurrency.js';
import {
  validateAllInputs,
  validateInterestRate,
  validateLoanAmount,
  validateTenure,
} from '../src/utils/validation.js';

describe('calculateEMI', () => {
  it('Test Case 1: ₹10,00,000 at 8.5% for 60 months', () => {
    const res = calculateEMI(1000000, 8.5, 60);
    assert.ok(Math.abs(res.emi - 20516.53) < 0.05, `Expected ~20516.53, got ${res.emi}`);
    assert.ok(res.totalInterest > 230000 && res.totalInterest < 232000);
    assert.ok(Math.abs(res.principalPercentage + res.interestPercentage - 100) < 1e-9);
  });

  it('Test Case 2: ₹1,00,000 at 0% for 12 months', () => {
    const res = calculateEMI(100000, 0, 12);
    assert.ok(Math.abs(res.emi - 8333.3333) < 0.01);
    assert.equal(res.totalInterest, 0);
    assert.ok(Math.abs(res.totalPayment - 100000) < 1e-6);
    assert.equal(res.principalPercentage, 100);
    assert.equal(res.interestPercentage, 0);
  });

  it('Test Case 3: ₹5,00,000 at 12% for 24 months', () => {
    const res = calculateEMI(500000, 12, 24);
    assert.ok(Math.abs(res.emi - 23536.74) < 0.05, `Expected ~23536.74, got ${res.emi}`);
  });

  it('Test Case 4: ₹10,00,000 at 36% for 360 months stays finite and accurate', () => {
    const res = calculateEMI(1000000, 36, 360);
    assert.ok(Number.isFinite(res.emi));
    assert.ok(Number.isFinite(res.totalPayment));
    assert.ok(Number.isFinite(res.totalInterest));
    // At 3% monthly, monthly interest alone is 30,000, so EMI must slightly exceed 30,000
    assert.ok(res.emi > 30000 && res.emi < 30005);
  });
});

describe('generateAmortizationSchedule', () => {
  it('reduces balance to 0 and sums principal paid to loan principal', () => {
    const principal = 1000000;
    const schedule = generateAmortizationSchedule(principal, 8.5, 60);
    assert.equal(schedule.length, 60);
    assert.equal(schedule[0].month, 1);
    assert.equal(schedule[schedule.length - 1].remainingBalance, 0);

    const totalPrincipalPaid = schedule.reduce((sum, row) => sum + row.principalPaid, 0);
    assert.ok(Math.abs(totalPrincipalPaid - principal) < 1e-4);
  });

  it('handles 0% interest schedule with zero interest paid', () => {
    const schedule = generateAmortizationSchedule(100000, 0, 12);
    assert.equal(schedule.length, 12);
    for (const row of schedule) {
      assert.equal(row.interestPaid, 0);
    }
    assert.equal(schedule[11].remainingBalance, 0);
  });
});

describe('validation rules (Test Case 5)', () => {
  it('rejects empty loan amount', () => {
    const res = validateLoanAmount('');
    assert.equal(res.isValid, false);
    assert.ok(res.error);
  });

  it('rejects loan amount below ₹1,000 and above ₹10 crore', () => {
    assert.equal(validateLoanAmount(999).isValid, false);
    assert.equal(validateLoanAmount(100000001).isValid, false);
    assert.equal(validateLoanAmount(1000).isValid, true);
    assert.equal(validateLoanAmount(100000000).isValid, true);
  });

  it('rejects negative interest rate and rate above 36%', () => {
    assert.equal(validateInterestRate(-0.5).isValid, false);
    assert.equal(validateInterestRate(36.1).isValid, false);
    assert.equal(validateInterestRate(0).isValid, true);
    assert.equal(validateInterestRate(36).isValid, true);
  });

  it('rejects zero tenure and tenure above 360 months', () => {
    assert.equal(validateTenure(0).isValid, false);
    assert.equal(validateTenure(361).isValid, false);
    assert.equal(validateTenure(1).isValid, true);
    assert.equal(validateTenure(360).isValid, true);
  });

  it('validateAllInputs returns combined errors and parsed values', () => {
    const invalid = validateAllInputs({ loanAmount: '', interestRate: -1, tenureMonths: 0 });
    assert.equal(invalid.isValid, false);
    assert.ok(invalid.errors.loanAmount);
    assert.ok(invalid.errors.interestRate);
    assert.ok(invalid.errors.tenureMonths);
  });
});

describe('formatting utilities', () => {
  it('formats Indian Rupees and tenure cleanly', () => {
    assert.equal(formatINR(1000000), '₹10,00,000');
    assert.equal(formatEMI(8333.3333), '₹8,333.33');
    assert.equal(formatTenure(60), '5 years');
    assert.equal(formatTenure(13), '1 year 1 month');
  });
});
