import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { stats, testimonials } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import "./Proof.css";

export default function Proof() {
  const [active, setActive] = useState(0);
  const statsRef = useReveal<HTMLDivElement>();
  const cardRef = useReveal<HTMLDivElement>();

  const next = () => setActive((v) => (v + 1) % testimonials.length);
  const prev = () => setActive((v) => (v - 1 + testimonials.length) % testimonials.length);
  const current = testimonials[active];

  return (
    <section id="proof" className="section proof">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Proof</span>
          <h2>Numbers ops leaders actually track.</h2>
        </div>

        <div ref={statsRef} className="proof__stats reveal">
          {stats.map((s) => (
            <div key={s.label} className="proof__stat">
              <span className="proof__stat-value text-gradient">{s.value}</span>
              <span className="proof__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div ref={cardRef} className="proof__testimonial reveal">
          <img src={current.avatar} alt="" className="proof__avatar" />
          <div className="proof__testimonial-body">
            <p className="proof__quote">&ldquo;{current.quote}&rdquo;</p>
            <div className="proof__attribution">
              <span className="proof__name">{current.name}</span>
              <span className="proof__role">{current.role}</span>
            </div>
          </div>
          <div className="proof__controls">
            <button aria-label="Previous testimonial" onClick={prev}>
              <FiChevronLeft />
            </button>
            <button aria-label="Next testimonial" onClick={next}>
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
