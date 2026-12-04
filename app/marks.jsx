export function Mark({ kind, className = "" }) {
  return (
    <svg className={`mark mark--${kind} ${className}`} viewBox="0 0 64 64" aria-hidden="true">
      {kind === "moth" && <>
        <path fill="currentColor" d="M29.3 28.7C22.5 20.8 13 16.1 4 16.5c.7 10.3 5.4 17 12.8 19.2-3.6 3.1-5.6 7.8-4.8 13.6 8.4-.5 14.2-5.1 18-12.9L29.3 28.7Zm5.4 0C41.5 20.8 51 16.1 60 16.5c-.7 10.3-5.4 17-12.8 19.2 3.6 3.1 5.6 7.8 4.8 13.6-8.4-.5-14.2-5.1-18-12.9l.7-7.7Z"/>
        <path fill="currentColor" d="M32 24c2.5 0 3.9 2.1 3.7 5.6l-1.3 11.5a2.4 2.4 0 0 1-4.8 0l-1.3-11.5C28.1 26.1 29.5 24 32 24Z"/>
        <path d="M31 25c-1-5.7-4.5-8.7-7.7-10m9.7 10c1-5.7 4.5-8.7 7.7-10" stroke="currentColor" strokeWidth="2.1" fill="none" strokeLinecap="round"/>
        <path d="M11 22c6.5 1.8 11.7 5.2 15.9 10.3M53 22c-6.5 1.8-11.7 5.2-15.9 10.3M16.9 44.4c3.8-1.6 6.8-4.1 9-7.3m21.2 7.3c-3.8-1.6-6.8-4.1-9-7.3" fill="none" stroke="var(--mark-detail, #283731)" strokeWidth="1.35" strokeLinecap="round"/>
      </>}
      {kind === "ember" && <>
        <path d="M34.7 6.5c2.9 11.4-7.4 16.4-5.4 25 3.7-1.7 6.3-5.6 7.5-9.8C45.4 27.6 50 34 50 41.9c0 10-8.2 17.1-18.1 17.1S14 51.5 14 41.9c0-6 3-11.8 8.8-16.7-.8 4.7-.2 7.2 1.2 9.1.4-5.3-.9-13.6 10.7-27.8Z" fill="currentColor"/>
        <path d="M32.9 39.2c.8 4.1 5 6.4 5 10.4a5.9 5.9 0 1 1-11.8 0c0-4 3.3-7.6 6.8-10.4Z" fill="var(--mark-detail, #283731)"/>
        <path d="M48 9v8m-4-4h8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      </>}
      {kind === "draw" && <path d="M19 27h26m-26 10h26" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>}
    </svg>
  );
}
