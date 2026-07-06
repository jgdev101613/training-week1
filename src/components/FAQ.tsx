import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { faqs } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import "./FAQ.css";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="section faq">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Plain Answers</span>
          <h2>Questions we get before the first call.</h2>
        </div>

        <div ref={ref} className="faq__list reveal">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q} className={`faq__item ${isOpen ? "is-open" : ""}`}>
                <button
                  className="faq__question"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <FiPlus className="faq__icon" />
                </button>
                <div className="faq__answer">
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
