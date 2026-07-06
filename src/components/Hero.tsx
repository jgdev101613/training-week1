import { FiArrowUpRight, FiPlayCircle } from "react-icons/fi";
import HeroPipeline from "./HeroPipeline";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="glow-blob hero__blob-a" />
      <div className="glow-blob hero__blob-b" />

      <div className="shell hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">Claude Implementation Partner</span>
          <h1 className="hero__title">
            Your busywork,
            <br />
            <span className="text-gradient">rewoven into automation.</span>
          </h1>
          <p className="hero__subhead">
            Loomwork designs and builds Claude-powered systems that take the repetitive parts of
            your business off your team's plate — deployed, documented, and running inside weeks.
          </p>

          <div className="hero__actions">
            <a href="#cta" className="btn btn-primary">
              Book a free workflow audit <FiArrowUpRight />
            </a>
            <a href="#process" className="btn btn-ghost">
              <FiPlayCircle /> See how it works
            </a>
          </div>

          <p className="hero__trust">Trusted by ops teams who used to live in spreadsheets.</p>
        </div>

        <div className="hero__visual">
          <HeroPipeline />
        </div>
      </div>
    </section>
  );
}
