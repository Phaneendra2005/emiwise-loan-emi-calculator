import Header from './components/Header';
import Hero from './components/Hero';
import LoanCalculator from './components/LoanCalculator';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <LoanCalculator />

        <section className="about-section" id="about" aria-labelledby="about-heading">
          <div className="container about-grid">
            <div>
              <h2 id="about-heading" className="about-title">
                Transparent reducing-balance math
              </h2>
              <p className="about-text">
                EMIWISE computes your Equated Monthly Installment using the standard reducing-balance
                method used by banks and housing finance institutions. Every payment covers the
                accrued monthly interest first, with the remainder reducing your outstanding
                principal.
              </p>
              <p className="about-text">
                All calculations execute locally in your browser with full floating-point precision
                and zero data transmission, giving you private, instant scenario modeling.
              </p>
            </div>

            <div className="formula-box">
              <div className="formula-label">Standard EMI Formula</div>
              <div className="formula-code">
                EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
              </div>
              <ul className="formula-vars">
                <li>
                  <strong>P</strong> - Principal loan amount (₹1,000 to ₹10 Crore)
                </li>
                <li>
                  <strong>r</strong> - Monthly interest rate (Annual Rate ÷ 12 ÷ 100)
                </li>
                <li>
                  <strong>n</strong> - Loan tenure in monthly installments (1 to 360)
                </li>
                <li>
                  <strong>0% Interest</strong> - Simplifies cleanly to EMI = P ÷ n
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
