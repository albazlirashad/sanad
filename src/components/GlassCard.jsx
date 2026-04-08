export default function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-[2rem] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 ${className}`}
    >
      {children}
    </div>
  );
}
