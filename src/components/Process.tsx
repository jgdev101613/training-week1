import { process } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import "./Process.css";

export default function Process() {
  return (
    <section id="process" className="section process">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">The Process</span>
          <h2>From scope to a running system in eight weeks.</h2>
          <p>Four phases, each with a named deliverable — you know what exists at the end of every one.</p>
        </div>

        <div className="process__timeline">
          <div className="process__line" aria-hidden="true" />
          {process.map((step, i) => {
            const ref = useReveal<HTMLDivElement>();
            return (
              <div key={step.title} ref={ref} className={`process__step reveal reveal-delay-${i + 1}`}>
                <div className="process__marker">{i + 1}</div>
                <div className="process__content">
                  <span className="process__window">{step.phase} · {step.window}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
