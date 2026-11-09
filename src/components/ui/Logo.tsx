/** The AB emblem: lime letters on an ink tile. Same drawing as app/icon.svg (the favicon). */
export default function Logo({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden
      className={`shrink-0 ${className}`}
    >
      <rect width="64" height="64" rx="14" fill="#1f1b16" />
      <g fill="#c6ff3d" fillRule="evenodd" transform="translate(-1 0)">
        <path d="M12 46 L20 18 H25 L33 46 H28 L26.3 40 H18.7 L17 46 Z M20 35.5 H25 L22.5 26 Z" />
        <path d="M36 18 H46.5 A6.5 6.5 0 0 1 46.5 31 A7.5 7.5 0 0 1 46.5 46 H36 Z M41 22.5 H45.5 A3 3 0 0 1 45.5 28.5 H41 Z M41 33.5 H46 A4 4 0 0 1 46 41.5 H41 Z" />
      </g>
    </svg>
  );
}
