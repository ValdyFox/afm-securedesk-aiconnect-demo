export function Brand({ className }: { className?: string }) {
  return (
    <span className={className}>
      afm<span className="sep">://</span>
      <span className="w-secure">secure</span>
      <span className="w-desk">desk</span>
    </span>
  );
}
