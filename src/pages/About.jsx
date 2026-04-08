import { motion } from "framer-motion";
import { useLang } from "../context/LanguageContext";
import SectionTitle from "../components/SectionTitle";
import GlassCard from "../components/GlassCard";

export default function About() {
  const { t } = useLang();

  return (
    <section className="page-shell pt-32 pb-24 md:pt-36 md:pb-32">
      <SectionTitle
        eyebrow={t.sections.about}
        title="فكرة سند باختصار"
        description={t.aboutText}
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <GlassCard className="order-2 lg:order-1">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["الثقة", "ملفات + تقييمات"],
              ["السرعة", "رحلة مختصرة"],
              ["العربية", "واجهة أولًا"],
              ["النمو", "جاهز للتوسع"],
            ].map(([title, desc], i) => (
              <motion.div
                key={title}
                whileHover={{ y: -4 }}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5"
              >
                <div className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700 dark:text-sky-300">
                  0{i + 1}
                </div>
                <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{desc}</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        <motion.div
          initial={{ opacity: 0, x: 26 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="order-1 lg:order-2 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-8 shadow-soft dark:border-white/10 dark:from-sky-500/10 dark:via-white/5 dark:to-emerald-500/10"
        >
          <div className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-sky-700 dark:border-white/10 dark:bg-white/5 dark:text-sky-300">
            Sanad
          </div>
          <h2 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white md:text-5xl">
            منصة تقرب بين الطلب والعرض
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
            تبسيط مسار الوصول إلى المهني المناسب، مع واجهة تعزز الثقة وتشرح الخدمات بوضوح.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["+120", "Providers"],
              ["+38", "Categories"],
              ["98%", "Satisfaction"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-[1.5rem] border border-white/60 bg-white/80 p-5 text-center dark:border-white/10 dark:bg-white/5">
                <div className="text-3xl font-semibold text-slate-950 dark:text-white">{value}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
