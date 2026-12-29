export function LatinVideo({ label, className }: { label: string; className: string }) {
  return (
    <video className={className} controls autoPlay loop muted playsInline preload="metadata"
      poster="/images/portada/venezuela.webp" aria-label={label}
      src="/images/portada/venezuela.mp4" />
  );
}
