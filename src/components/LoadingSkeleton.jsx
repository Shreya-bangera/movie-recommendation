export default function LoadingSkeleton({ cards = 6 }) {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: cards }).map((_, idx) => (
        <div
          key={idx}
          className="min-w-[160px] animate-pulse rounded-xl border border-slate-800 bg-slate-900/60 sm:min-w-[190px]"
        >
          <div className="h-60 w-full bg-slate-800/80" />
          <div className="space-y-2 p-3">
            <div className="h-4 w-4/5 rounded bg-slate-700" />
            <div className="h-3 w-2/5 rounded bg-slate-800" />
            <div className="h-7 w-full rounded bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
