/**
 * Kavajam "K" mark, drawn from the brand guidelines' construction
 * grid (100 units): a fully rounded 32 × 88 case stem with a 13-unit
 * camera cutout, and two 15-unit arms with round ends.
 *
 * Uses currentColor, so it is white on the black sidebar and black on
 * light surfaces. The cutout is a real hole (mask), not a painted dot.
 */
export function KavajamMark({
  className,
  title = "Kavajam",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={title}
      fill="currentColor"
    >
      <defs>
        <mask id="kv-camera-cutout">
          <rect width="100" height="100" fill="#fff" />
          <circle cx="24" cy="23" r="6.5" fill="#000" />
        </mask>
      </defs>
      <rect
        x="8"
        y="6"
        width="32"
        height="88"
        rx="16"
        mask="url(#kv-camera-cutout)"
      />
      <g fill="none" stroke="currentColor" strokeWidth="15" strokeLinecap="round">
        <line x1="81" y1="23" x2="52" y2="55" />
        <line x1="58" y1="62" x2="83" y2="88" />
      </g>
    </svg>
  );
}
