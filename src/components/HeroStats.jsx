export default function HeroStats({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map(([value, label]) => (
        <div
          key={label}
          className="rounded-[1.75rem] border border-white/25 bg-white/75 p-5 text-center shadow-soft backdrop-blur-2xl dark:border-white/10 dark:bg-white/5"
        >
          <div className="text-3xl font-semibold text-slate-950 dark:text-white">{value}</div>
          <div className="mt-2 text-xs uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
