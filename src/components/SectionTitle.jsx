export default function SectionTitle({ eyebrow, title, description, center = true, dark = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div className={`mb-3 text-xs uppercase tracking-[0.45em] ${dark ? "text-sky-300/80" : "text-sky-700/80"}`}>
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white md:text-5xl">
        {title}
      </h2>
      <p className={`mt-5 text-base leading-8 md:text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>
        {description}
      </p>
    </div>
  );
}
