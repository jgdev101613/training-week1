import { FiClock, FiUserCheck, FiShuffle } from "react-icons/fi";
import { problems } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import "./Problems.css";

const icons = [FiClock, FiUserCheck, FiShuffle];

export default function Problems() {
  return (
    <section className="section problems">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">The Problem</span>
          <h2>Manual work doesn't announce itself. It just adds up.</h2>
          <p>
            Most teams don't notice how much time repetitive tasks cost until someone finally adds
            it up. By then, it's a habit baked into how the whole business runs.
          </p>
        </div>

        <div className="problems__grid">
          {problems.map((p, i) => {
            const Icon = icons[i];
            const ref = useReveal<HTMLDivElement>();
            return (
              <div
                key={p.title}
                ref={ref}
                className={`problems__card reveal reveal-delay-${i + 1}`}
              >
                <Icon size={22} className="problems__icon" />
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
