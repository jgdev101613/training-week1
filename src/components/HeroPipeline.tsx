import "./HeroPipeline.css";

const inputs = [
  { y: 40, label: "Inbox" },
  { y: 110, label: "CRM" },
  { y: 180, label: "Sheets" },
  { y: 250, label: "Tickets" },
];

const outputs = [
  { y: 60, label: "Routed" },
  { y: 150, label: "Logged" },
  { y: 240, label: "Reported" },
];

export default function HeroPipeline() {
  return (
    <div className="hero-pipeline" role="img" aria-label="Diagram of scattered business tasks converging into a Claude-powered node and emerging as organized, automated outcomes">
      <svg viewBox="0 0 560 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="thread-grad" x1="0" y1="0" x2="560" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#c026d3" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e2c8ff" />
            <stop offset="45%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#5b21b6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* input threads */}
        {inputs.map((p, i) => (
          <path
            key={`in-${i}`}
            className="hp-thread hp-thread--in"
            style={{ animationDelay: `${i * 0.15}s` }}
            d={`M 30 ${p.y} C 140 ${p.y}, 190 150, 260 150`}
            stroke="url(#thread-grad)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}

        {/* output threads */}
        {outputs.map((p, i) => (
          <path
            key={`out-${i}`}
            className="hp-thread hp-thread--out"
            style={{ animationDelay: `${0.5 + i * 0.15}s` }}
            d={`M 300 150 C 370 150, 420 ${p.y}, 530 ${p.y}`}
            stroke="url(#thread-grad)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}

        {/* central node */}
        <circle className="hp-node-glow" cx="280" cy="150" r="46" fill="url(#node-glow)" />
        <circle className="hp-node" cx="280" cy="150" r="14" fill="#f4effc" />

        {/* input labels */}
        {inputs.map((p, i) => (
          <g key={`li-${i}`} className="hp-tag" style={{ animationDelay: `${0.9 + i * 0.08}s` }}>
            <circle cx="30" cy={p.y} r="4" fill="#e2c8ff" />
            <text x="42" y={p.y + 4} className="hp-label">
              {p.label}
            </text>
          </g>
        ))}

        {/* output labels */}
        {outputs.map((p, i) => (
          <g key={`lo-${i}`} className="hp-tag" style={{ animationDelay: `${1.1 + i * 0.08}s` }}>
            <circle cx="530" cy={p.y} r="4" fill="#e2c8ff" />
            <text x="518" y={p.y + 4} textAnchor="end" className="hp-label">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
