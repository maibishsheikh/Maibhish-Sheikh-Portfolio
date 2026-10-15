/** Top-down jet silhouette pointing right (+x). Used by the hero, the flight log and the page rail. */
export function PlaneShape({ className }: { className?: string }) {
  return (
    <path
      className={className}
      d="M23 12 L15.5 10.2 L9 3.2 L6.6 3.2 L9.4 10 L4.2 9.6 L2.2 7.4 L1 7.4 L2.4 12 L1 16.6 L2.2 16.6 L4.2 14.4 L9.4 14 L6.6 20.8 L9 20.8 L15.5 13.8 Z"
    />
  );
}

export function PlaneIcon({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <PlaneShape />
    </svg>
  );
}
