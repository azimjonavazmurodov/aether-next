export function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
      <div className="aspect-square bg-white/5" />
      <div className="space-y-2 p-4">
        <div className="h-3 w-1/3 rounded bg-white/10" />
        <div className="h-4 w-2/3 rounded bg-white/10" />
        <div className="h-3 w-1/2 rounded bg-white/10" />
        <div className="mt-4 h-8 w-full rounded-xl bg-white/10" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-8 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
}
