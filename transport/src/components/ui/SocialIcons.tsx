/** Brand logos as inline SVG (Lucide no longer ships brand icons). */
type IconProps = { className?: string };

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63A20.9 20.9 0 0 0 14.25 4.5c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21h3.04Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6.94 8.98H3.75V20.5h3.19V8.98ZM5.35 3.5a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7ZM20.25 13.9c0-3.1-1.66-5.16-4.4-5.16-1.56 0-2.6.86-3.04 1.68h-.04V8.98H9.7V20.5h3.18v-5.7c0-1.5.28-2.96 2.15-2.96 1.84 0 1.86 1.72 1.86 3.06v5.6h3.18l.18-6.6Z" />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.75 3.5h3.07l-6.7 7.66 7.88 10.34h-6.17l-4.83-6.32-5.53 6.32H2.4l7.17-8.2L2 3.5h6.33l4.37 5.77 5.05-5.77Zm-1.08 16.18h1.7L7.4 5.23H5.58l11.09 14.45Z" />
    </svg>
  );
}

export function WhatsappIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2.5a9.43 9.43 0 0 0-8.1 14.25L2.5 21.5l4.87-1.4A9.43 9.43 0 1 0 12.04 2.5Zm0 17.2c-1.47 0-2.9-.4-4.15-1.15l-.3-.18-2.89.83.85-2.8-.2-.31a7.76 7.76 0 1 1 6.69 3.6Zm4.27-5.8c-.23-.12-1.38-.68-1.6-.76-.21-.08-.37-.12-.52.12-.16.23-.6.76-.74.91-.13.16-.27.18-.5.06a6.37 6.37 0 0 1-3.17-2.77c-.24-.41.24-.38.68-1.27.08-.15.04-.29-.02-.41-.06-.12-.52-1.26-.72-1.72-.19-.45-.38-.39-.52-.4h-.45a.86.86 0 0 0-.62.3c-.21.23-.81.79-.81 1.93s.83 2.24.95 2.4c.12.15 1.63 2.5 3.96 3.5 1.47.64 2.05.69 2.78.58.45-.07 1.38-.56 1.58-1.11.2-.55.2-1.02.13-1.11-.05-.1-.21-.16-.44-.28Z" />
    </svg>
  );
}
