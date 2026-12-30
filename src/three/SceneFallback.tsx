export function SceneFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      role="img"
      aria-label="Abstract layered dark engineering prism with indigo and teal lighting"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 52% 48%, rgba(89, 108, 255, 0.24) 0%, rgba(32, 214, 194, 0.14) 34%, rgba(16, 19, 28, 0) 70%)',
        }}
      />

      <svg
        viewBox="0 0 460 460"
        className="relative h-[92%] w-[92%] max-w-[440px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="darkRingA" x1="70" y1="80" x2="390" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#AAB5C8" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#596CFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#20D6C2" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="obsidianTop" x1="230" y1="100" x2="230" y2="235" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#596CFF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#171D29" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="obsidianLeft" x1="125" y1="175" x2="230" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#202938" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#10131C" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="obsidianRight" x1="335" y1="175" x2="230" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#20D6C2" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#171D29" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        <ellipse
          cx="230"
          cy="226"
          rx="172"
          ry="66"
          transform="rotate(-24 230 226)"
          stroke="url(#darkRingA)"
          strokeWidth="2.2"
        />
        <ellipse
          cx="230"
          cy="226"
          rx="150"
          ry="150"
          stroke="#AAB5C8"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="3 9"
        />
        <ellipse
          cx="230"
          cy="226"
          rx="132"
          ry="48"
          transform="rotate(34 230 226)"
          stroke="#20D6C2"
          strokeOpacity="0.78"
          strokeWidth="1.6"
        />

        <polygon points="230,104 328,214 230,248 132,214" fill="url(#obsidianTop)" />
        <polygon points="132,214 230,248 230,348" fill="url(#obsidianLeft)" />
        <polygon points="328,214 230,248 230,348" fill="url(#obsidianRight)" />
        <polygon
          points="230,104 328,214 230,348 132,214"
          stroke="#F4F1EA"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <line x1="230" y1="104" x2="230" y2="348" stroke="#F4F1EA" strokeOpacity="0.2" strokeWidth="1" />

        <polygon
          points="230,164 274,218 230,282 186,218"
          fill="#20D6C2"
          fillOpacity="0.16"
          stroke="#20D6C2"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />

        <circle cx="384" cy="156" r="4.5" fill="#596CFF" />
        <circle cx="88" cy="276" r="3.5" fill="#20D6C2" />
        <circle cx="314" cy="316" r="3" fill="#F4F1EA" fillOpacity="0.7" />
      </svg>
    </div>
  );
}
