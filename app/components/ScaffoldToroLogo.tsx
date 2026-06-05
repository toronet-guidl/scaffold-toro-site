export default function ScaffoldToroLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
      <defs>
        <linearGradient id="topG" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="100%" stopColor="#4ADE80" />
        </linearGradient>
        <linearGradient id="leftG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
        <linearGradient id="rightG" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
      </defs>

      <g stroke="#CBD5E1" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M 78.76 130 L 200 60" />
        <path d="M 78.76 200 L 260.62 95" />
        <path d="M 78.76 270 L 321.24 130" />
        <path d="M 139.38 305 L 321.24 200" />
        <path d="M 200 340 L 321.24 270" />

        <path d="M 200 60 L 321.24 130" />
        <path d="M 139.38 95 L 321.24 200" />
        <path d="M 78.76 130 L 321.24 270" />
        <path d="M 78.76 200 L 260.62 305" />
        <path d="M 78.76 270 L 200 340" />

        <path d="M 78.76 130 L 78.76 270" />
        <path d="M 139.38 95 L 139.38 305" />
        <path d="M 200 60 L 200 340" />
        <path d="M 260.62 95 L 260.62 305" />
        <path d="M 321.24 130 L 321.24 270" />
      </g>

      <path
        d="M 200 60 L 321.24 130 L 321.24 270 L 200 340 L 78.76 270 L 78.76 130 Z"
        stroke="#94A3B8"
        strokeWidth="4"
        fill="none"
        strokeLinejoin="round"
      />

      <g stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round">
        <polygon points="200,200 139.38,165 200,130 260.62,165" fill="url(#topG)" />
        <polygon points="200,200 139.38,165 139.38,235 200,270" fill="url(#leftG)" />
        <polygon points="200,200 260.62,165 260.62,235 200,270" fill="url(#rightG)" />
      </g>

      <g fill="#FFFFFF" strokeWidth="2.5">
        <g stroke="#94A3B8">
          <circle cx="200" cy="60" r="5" />
          <circle cx="321.24" cy="130" r="5" />
          <circle cx="321.24" cy="270" r="5" />
          <circle cx="200" cy="340" r="5" />
          <circle cx="78.76" cy="270" r="5" />
          <circle cx="78.76" cy="130" r="5" />
        </g>
      </g>
    </svg>
  );
}
