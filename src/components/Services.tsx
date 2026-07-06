import { FiSearch, FiCpu, FiGitMerge, FiUsers } from "react-icons/fi";
import { services } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import "./Services.css";

const icons = [FiSearch, FiCpu, FiGitMerge, FiUsers];

export default function Services() {
  return (
    <section id="work" className="section services">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">What We Weave</span>
          <h2>Four ways we put Claude to work inside your business.</h2>
          <p>
            Every engagement ships as a running system inside your environment — not a slide deck
            describing one.
          </p>
        </div>

        <div className="services__grid">
          {services.map((s, i) => {
            const Icon = icons[i];
            const ref = useReveal<HTMLDivElement>();
            return (
              <div
                key={s.title}
                ref={ref}
                className={`services__card reveal reveal-delay-${(i % 4) + 1} ${i % 2 === 1 ? "services__card--offset" : ""}`}
              >
                <div className="services__icon-wrap">
                  <Icon size={20} />
                </div>
                <span className="services__tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
