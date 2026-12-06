# EMIWISE - Loan EMI Calculator

<p align="center">
  <strong>Clarity in every payment.</strong>
</p>

<p align="center">
  A premium, responsive Loan EMI Calculator built with React that helps users estimate monthly loan payments, understand interest costs, and explore detailed repayment schedules.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Tests-12%2F12%20Passing-success" alt="Tests Passing" />
  <img src="https://img.shields.io/badge/Responsive-Yes-success" alt="Responsive" />
</p>

---

## Live Demo and Repository

**Live Project:** [EMIWISE Loan EMI Calculator](https://emiwise-loan-emi-calculator.vercel.app/)

**GitHub Repository:** [View Source Code](https://github.com/Phaneendra2005/emiwise-loan-emi-calculator)

---

## Overview

EMIWISE is a modern loan EMI calculator designed to make financial planning simpler and more transparent.

Users can enter a loan amount, annual interest rate, and repayment tenure to instantly calculate their estimated monthly EMI, total interest payable, and total repayment amount.

The application combines accurate reducing-balance financial calculations with an elegant user interface, interactive visualizations, and a detailed month-by-month amortization schedule.

## Screenshots

### Desktop Interface

![EMIWISE Desktop Screenshot](screenshots/emiwise-desktop.png)

### Mobile Interface: View 1

![EMIWISE Mobile Screenshot 1](screenshots/emiwise-mobile1.png)

### Mobile Interface: View 2

![EMIWISE Mobile Screenshot 2](screenshots/emiwise-mobile2.png)

### Financial Breakdown

![EMIWISE Financial Breakdown](screenshots/emiwise-breakdown.png)

---

## Features

### 1. Real-Time EMI Calculation

- Calculates monthly EMI using the standard reducing-balance method.
- Instantly updates results when loan inputs change.
- Handles zero-interest loans correctly.
- Maintains full floating-point precision internally.

### 2. Interactive Loan Configuration

- Editable loan amount input.
- Annual interest rate input.
- Loan tenure selection in years and months.
- Synchronized range sliders.
- Quick tenure presets: 1, 3, 5, 10, 20 and 30 years.
- Indian currency formatting.

### 3. Financial Breakdown

- Monthly EMI.
- Principal amount.
- Total interest payable.
- Total repayment amount.
- Principal and interest percentages.
- Interactive financial breakdown visualization.

### 4. Amortization Schedule

- Detailed month-by-month repayment schedule.
- Opening outstanding balance.
- Monthly EMI.
- Principal paid.
- Interest paid.
- Remaining loan balance.
- Paginated schedule for easier navigation.

### 5. Additional Functionality

- Reset calculator to default values.
- Copy loan calculation summary.
- Download complete repayment details as CSV.
- Instant calculation updates.
- Responsive mobile navigation.

### 6. Input Validation

- Loan amount: ₹1,000 to ₹10 crore.
- Annual interest rate: 0% to 36%.
- Loan tenure: 1 to 360 months.
- Rejects invalid, negative and out-of-range values.
- Displays clear validation messages.
- Prevents misleading calculations from invalid inputs.

### 7. Responsive and Accessible Design

- Desktop, tablet and mobile support.
- Semantic HTML structure.
- Keyboard accessibility.
- Visible focus indicators.
- Accessible form labels.
- Reduced-motion support.
- Responsive layouts without horizontal page overflow.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI development |
| Vite 6 | Development server and build tooling |
| JavaScript ES6+ | Application logic |
| CSS3 | Responsive styling and layouts |
| Lucide React | Interface icons |
| SVG | Financial breakdown visualization |
| Node.js Test Runner | Unit testing |
| Intl.NumberFormat | Indian currency formatting |

---

## EMI Calculation Formula

EMIWISE uses the standard reducing-balance EMI formula:

\[
EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n-1}
\]

Where:

- **P** = Principal loan amount.
- **r** = Monthly interest rate (Annual interest rate / 12 / 100).
- **n** = Total number of monthly installments.

### Zero Interest Rate

When the annual interest rate is zero:

\[
EMI = \frac{P}{n}
\]

### Additional Calculations

**Total Payment:**

\[
TotalPayment = EMI \times n
\]

**Total Interest:**

\[
TotalInterest = TotalPayment - P
\]

All calculations are performed locally in the browser.

---

## Project Structure

```text
emiwise-loan-emi-calculator/
│
├── public/
│   └── favicon.svg
│
├── screenshots/
│   ├── emiwise-desktop.png
│   ├── emiwise-mobile1.png
│   ├── emiwise-mobile2.png
│   └── emiwise-breakdown.png
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── LoanCalculator.jsx
│   │   ├── LoanInput.jsx
│   │   ├── EMIResults.jsx
│   │   ├── BreakdownChart.jsx
│   │   ├── AmortizationSchedule.jsx
│   │   └── Footer.jsx
│   │
│   ├── utils/
│   │   ├── calculateEMI.js
│   │   ├── formatCurrency.js
│   │   └── validation.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── tests/
│   └── emi.test.js
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (18 or later recommended).
- npm.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/Phaneendra2005/emiwise-loan-emi-calculator.git
```

### 2. Navigate to the Project

```bash
cd emiwise-loan-emi-calculator
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

### 5. Run Unit Tests

```bash
npm test
```

### 6. Create Production Build

```bash
npm run build
```

The optimized production files are generated inside the `dist/` directory.

---

## Testing

The application includes unit tests covering financial calculations, amortization generation, validation and currency formatting.

**Test Results: 12/12 Passing**

Test scenarios include:

| Test Scenario | Expected Result |
|---|---|
| ₹10,00,000 at 8.5% for 60 months | EMI ≈ ₹20,516.53 |
| ₹1,00,000 at 0% for 12 months | EMI ≈ ₹8,333.33 |
| ₹5,00,000 at 12% for 24 months | EMI ≈ ₹23,536.74 |
| ₹10,00,000 at 36% for 360 months | Finite and valid EMI |
| Invalid loan amount | Validation error |
| Negative interest rate | Validation error |
| Invalid tenure | Validation error |
| Amortization final balance | Zero after final installment |

Run the test suite using:

```bash
npm test
```

---

## Privacy

EMIWISE performs its financial calculations directly in the user's browser.

No backend, authentication or external financial API is required for the calculator.

Loan inputs are processed locally rather than transmitted to a server.

---

## Future Improvements

Potential enhancements include:

- Loan comparison between multiple scenarios.
- Prepayment and early loan closure calculator.
- Downloadable PDF repayment reports.
- Additional loan types and repayment options.
- More advanced financial planning tools.

---

## Author

**Phaneendra Kanduri**

B.Tech Computer Science and Engineering, Cyber Security

- **GitHub:** [Phaneendra2005](https://github.com/Phaneendra2005)
- **LinkedIn:** [Phaneendra Kanduri](https://www.linkedin.com/in/phaneendra-kanduri/)
- **Portfolio:** [Personal Portfolio](https://phaneendra2005.github.io/phaneendra-portfolio/)

---

<p align="center">
  <strong>EMIWISE</strong>
  <br />
  Clarity in every payment.
  <br /><br />
  Built with React and JavaScript.
</p>
