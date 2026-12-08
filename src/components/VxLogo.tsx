export function VxLogo({ className = 'w-9 h-9 shrink-0' }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg fill="none" viewBox="0 0 120 48" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="vxGrad" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4">
              <animate
                attributeName="stop-color"
                dur="6s"
                repeatCount="indefinite"
                values="#06B6D4;#1D4ED8;#7C3AED;#D4AF37;#06B6D4"
              />
            </stop>
            <stop offset="50%" stopColor="#7C3AED">
              <animate
                attributeName="stop-color"
                dur="6s"
                repeatCount="indefinite"
                values="#7C3AED;#D4AF37;#06B6D4;#1D4ED8;#7C3AED"
              />
            </stop>
            <stop offset="100%" stopColor="#D4AF37">
              <animate
                attributeName="stop-color"
                dur="6s"
                repeatCount="indefinite"
                values="#D4AF37;#06B6D4;#1D4ED8;#7C3AED;#D4AF37"
              />
            </stop>
          </linearGradient>
        </defs>
        <path
          d="M10 10 L26 38 L42 10"
          stroke="url(#vxGrad)"
          strokeDasharray="80"
          strokeDashoffset="80"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4.5"
        >
          <animate attributeName="stroke-dashoffset" dur="1.1s" fill="freeze" from="80" to="0" />
        </path>
        <path
          d="M52 10 L78 38 M78 10 L52 38"
          stroke="url(#vxGrad)"
          strokeDasharray="90"
          strokeDashoffset="90"
          strokeLinecap="round"
          strokeWidth="4.5"
        >
          <animate attributeName="stroke-dashoffset" begin="0.2s" dur="1.1s" fill="freeze" from="90" to="0" />
        </path>
        <circle cx="96" cy="24" fill="#D4AF37" opacity="0" r="4">
          <animate attributeName="opacity" begin="0.9s" dur="0.5s" fill="freeze" from="0" to="1" />
        </circle>
      </svg>
    </div>
  );
}
