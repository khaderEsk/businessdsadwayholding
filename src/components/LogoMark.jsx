/** Converging-rays mark inspired by the Business Way logo. */
export default function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="logo-mark">
      <rect width="40" height="40" fill="var(--navy)" />
      <g stroke="var(--brass)" strokeWidth="1.6" fill="none">
        <path d="M6 40 L17 8" />
        <path d="M34 40 L23 8" />
        <path d="M17 40 L19 8" />
        <path d="M23 40 L21 8" />
      </g>
    </svg>
  );
}
