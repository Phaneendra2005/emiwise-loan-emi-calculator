# EMIWISE — Loan EMI Calculator

**Clarity in every payment.**

EMIWISE is a production-quality Loan EMI Calculator built with React 19 and Vite. Designed with a restrained fintech aesthetic, it delivers instant reducing-balance EMI calculations, transparent principal-versus-interest breakdowns, real-time input validation, and a complete month-by-month amortization schedule—all running locally in the browser with zero backend dependencies.

---

## Key Features

- **Instant EMI Calculation:** Real-time monthly EMI, total interest payable, and total repayment updates as you type or adjust sliders.
- **Synchronized Controls:** Bidirectional synchronization between editable numerical inputs (with Indian Rupee `en-IN` grouping) and range sliders, plus quick tenure presets (`1Y`–`30Y`) and combined years/months entry.
- **Visual Principal vs. Interest Breakdown:** Accessible SVG donut chart with exact percentages and clear legend.
- **Amortization Schedule:** Expandable, paginated month-by-month repayment table showing opening balance, monthly EMI, principal paid, interest paid, and remaining balance.
- **Real Input Validation:** Rejects empty, negative, non-numeric, and out-of-range values with clear inline error messages and prevents misleading calculations.
- **Export & Share:** One-click clipboard summary copy and clean CSV download of the loan summary and full amortization schedule.
- **Accessible & Responsive:** Semantic HTML, ARIA attributes, keyboard navigation, `prefers-reduced-motion` support, and responsive layouts from `320px` mobile to `1440px+` desktop.

---

## Technology Stack

- **React 19** (Functional components & Hooks)
- **Vite 6** (Development server & production bundler)
- **Modern CSS3** (Custom properties, CSS Grid/Flexbox, tabular numerals)
- **Lucide React** (Crisp UI icons)
- **Node.js Test Runner** (`node --test` for calculation and validation unit tests)

---

## Screenshots

> Add application screenshots to a `docs/screenshots/` folder and reference them here:
>
> 1. Run `npm run dev` and open the app in your browser.
> 2. Capture desktop (`1440×900`) and mobile (`375×812`) views.
> 3. Save them as `docs/screenshots/desktop.png` and `docs/screenshots/mobile.png` and embed them below:
>
> ```markdown
> ![EMIWISE Desktop View](docs/screenshots/desktop.png)
> ![EMIWISE Mobile View](docs/screenshots/mobile.png)
> ```

---

## Installation

Ensure **Node.js 18+** and **npm** are installed, then run:

```bash
npm install
```

---

## Local Development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

Run unit tests for the calculation engine, validation, and formatting utilities:

```bash
npm test
```

---

## Production Build

Build the optimized production bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## EMI Formula Explanation

EMIWISE uses the standard reducing-balance EMI formula:

```text
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

Where:
- **P** = Principal loan amount
- **r** = Monthly interest rate (`annualRate / 12 / 100`)
- **n** = Total number of monthly installments

**Zero-Interest Edge Case (`r = 0`):**

```text
EMI = P / n
```

Total Payment is `EMI × n`, and Total Interest Payable is `Total Payment − P`. Full floating-point precision is preserved internally and rounded only for display using `Intl.NumberFormat('en-IN')`.

---

## Validation Rules

| Field | Minimum | Maximum | Notes |
| --- | --- | --- | --- |
| **Loan Amount** | `₹1,000` | `₹10,00,00,000` (₹10 Crore) | Must be a valid positive number; non-empty |
| **Interest Rate** | `0%` p.a. | `36%` p.a. | Step `0.1%`; rejects negative or non-numeric values |
| **Loan Tenure** | `1` month | `360` months (30 years) | Whole months via Years/Months inputs, slider, or presets |

---

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AmortizationSchedule.jsx
│   │   ├── BreakdownChart.jsx
│   │   ├── EMIResults.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── LoanCalculator.jsx
│   │   └── LoanInput.jsx
│   ├── utils/
│   │   ├── calculateEMI.js
│   │   ├── formatCurrency.js
│   │   └── validation.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── emi.test.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Future Improvements

- **Prepayment & Part-Payment Modeling:** Simulate lump-sum prepayments and view tenure or EMI reduction impact.
- **Loan Comparison Mode:** Side-by-side comparison of two loan offers with differing interest rates or tenures.
- **Yearly Amortization Summary:** Toggle between monthly and annual aggregated repayment views.
