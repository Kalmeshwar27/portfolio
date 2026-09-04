export default function HeroBackground() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="fade-edge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0D1119" stopOpacity="1" />
          <stop offset="15%" stopColor="#0D1119" stopOpacity="0" />
          <stop offset="85%" stopColor="#0D1119" stopOpacity="0" />
          <stop offset="100%" stopColor="#0D1119" stopOpacity="1" />
        </linearGradient>
        <mask id="edge-mask">
          <rect x="0" y="0" width="1200" height="900" fill="white" />
          <rect x="0" y="0" width="1200" height="900" fill="url(#fade-edge)" />
        </mask>
      </defs>

      <g mask="url(#edge-mask)" className="pipeline-lines">
        <path
          d="M -100 160 C 250 160, 300 340, 620 320 S 1000 120, 1300 200"
          className="pipeline-track"
        />
        <path
          d="M -100 420 C 200 500, 420 260, 700 420 S 1050 560, 1300 480"
          className="pipeline-track"
        />
        <path
          d="M -100 680 C 260 620, 380 800, 660 700 S 980 560, 1300 660"
          className="pipeline-track"
        />

        <path
          d="M -100 160 C 250 160, 300 340, 620 320 S 1000 120, 1300 200"
          className="pipeline-pulse"
          style={{ animationDelay: "0s" }}
        />
        <path
          d="M -100 420 C 200 500, 420 260, 700 420 S 1050 560, 1300 480"
          className="pipeline-pulse"
          style={{ animationDelay: "-3.2s" }}
        />
        <path
          d="M -100 680 C 260 620, 380 800, 660 700 S 980 560, 1300 660"
          className="pipeline-pulse"
          style={{ animationDelay: "-6.1s" }}
        />

        <circle cx="620" cy="320" r="4" className="pipeline-node" style={{ animationDelay: "0.4s" }} />
        <circle cx="700" cy="420" r="4" className="pipeline-node" style={{ animationDelay: "1.6s" }} />
        <circle cx="660" cy="700" r="4" className="pipeline-node" style={{ animationDelay: "2.8s" }} />
      </g>
    </svg>
  );
}
