import { BrandLogo } from './Header';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <BrandLogo />
          <div>
            <div className="footer-name">EMIWISE</div>
            <div className="footer-tagline">Clarity in every payment.</div>
          </div>
        </div>
        <p className="footer-note">
          © {year} EMIWISE. Calculations run locally in your browser.
        </p>
      </div>
    </footer>
  );
}
