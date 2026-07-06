import { FiLinkedin, FiTwitter, FiYoutube } from "react-icons/fi";
import Logo from "./Logo";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <div className="footer__top">
          <a href="#top" className="footer__brand">
            <Logo size={26} />
            <span>Loomwork</span>
          </a>

          <nav className="footer__links" aria-label="Footer">
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#proof">Proof</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="footer__social">
            <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="#" aria-label="Twitter"><FiTwitter /></a>
            <a href="#" aria-label="YouTube"><FiYoutube /></a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Loomwork. All rights reserved.</p>
          <p className="footer__disclaimer">
            Loomwork is an independent consulting firm. Claude and Anthropic are trademarks of
            Anthropic, PBC. This page uses placeholder content for demonstration purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
