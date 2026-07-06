import { FiArrowUpRight } from "react-icons/fi";
import { useReveal } from "../hooks/useReveal";
import "./FinalCTA.css";

export default function FinalCTA() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="cta" className="section cta">
      <div className="shell">
        <div ref={ref} className="cta__panel reveal">
          <div className="glow-blob cta__blob" />
          <div className="cta__content">
            <span className="eyebrow">Bring Us The Workflow</span>
            <h2>Ready to stop doing the busywork yourself?</h2>
            <p>Thirty minutes, one workflow, and a straight answer on whether Claude is the right tool for it.</p>
            <a href="#" className="btn btn-primary">
              Book your free audit <FiArrowUpRight />
            </a>
            <span className="cta__fineprint">No obligation · 30-minute call</span>
          </div>
        </div>
      </div>
    </section>
  );
}
