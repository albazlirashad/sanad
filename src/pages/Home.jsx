import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "../context/LanguageContext";
import SectionTitle from "../components/SectionTitle";
import GlassCard from "../components/GlassCard";
import HeroStats from "../components/HeroStats";

export default function Home() {
  const { t } = useLang();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, -120]);
  const contentY = useTransform(scrollY, [0, 500], [0, 140]);
  const opacity = useTransform(scrollY, [0, 320], [1, 0]);

  return (
    <>
      <section className="relative min-h-screen overflow-hidden pt-28">
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.26),transparent_25%),radial-gradient(circle_at_top_right,rgba(16,185,129,0.20),transparent_24%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.9),transparent_40%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.20),transparent_22%),radial-gradient(circle_at_top_right,rgba(16,185,129,0.16),transparent_20%),radial-gradient(circle_at_bottom,rgba(15,23,42,0.9),transparent_44%)]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f6f8fc] dark:to-slate-950" />

        <motion.div style={{ y: contentY, opacity }} className="page-shell relative z-10 py-16">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-sky-200/80 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-sky-700 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-sky-300">
                <span className="h-2 w-2 rounded-full bg-sky-500 shadow-[0_0_18px_rgba(14,165,233,0.85)]" />
                {t.hero.badge}
              </div>

              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.05em] text-slate-950 dark:text-white md:text-7xl xl:text-8xl">
                {t.hero.title}
                <span className="block bg-gradient-to-r from-sky-700 via-cyan-600 to-emerald-500 bg-clip-text text-transparent">
                  {t.hero.highlight}
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-9 text-slate-600 dark:text-slate-300 md:text-xl">
                {t.hero.desc}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-slate-950 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  {t.common.getStarted}
                </a>
                <a
                  href="/projects"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/80 px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  {t.common.explore}
                </a>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9 }}
              className="relative"
            >
              <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-br from-sky-500/25 via-cyan-400/15 to-emerald-400/20 blur-3xl" />
              <GlassCard className="relative overflow-hidden p-8 md:p-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.75),transparent_35%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_35%)]" />
                <div className="relative flex h-full min-h-[560px] flex-col justify-between">
                  <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                    <span>2026</span>
                    <span>Sanad Marketplace</span>
                  </div>

                  <div>
                    <div className="mb-5 inline-flex rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-sky-700 dark:border-white/10 dark:bg-white/5 dark:text-sky-300">
                      Trust-first marketplace
                    </div>
                    <h2 className="max-w-xl text-3xl font-semibold leading-tight text-slate-950 dark:text-white md:text-5xl">
                      منصة منظمة تمنح كل مقدم خدمة
                      <span className="block text-slate-500 dark:text-slate-300">واجهة واضحة وعصرية للعرض والتواصل.</span>
                    </h2>
                  </div>

                  <HeroStats stats={t.hero.stats} />
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="page-shell py-24 md:py-32">
        <SectionTitle
          eyebrow={t.sections.how}
          title="رحلة بسيطة تبدأ من أول ضغطة"
          description="التجربة مصممة لتكون سهلة على الجوال أولًا، مع خطوات واضحة لكل من العميل ومقدم الخدمة."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {t.how.map(([step, title, desc], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <GlassCard className="h-full">
                <div className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-sky-700 dark:text-sky-300">
                  {step}
                </div>
                <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-white/60 py-24 dark:bg-white/5 md:py-32">
        <div className="page-shell">
          <SectionTitle
            eyebrow={t.sections.why}
            title="واجهة تبني الثقة من النظرة الأولى"
            description="كل عنصر هنا مصمم ليجعل سند تبدو كمنصة احترافية جاهزة للنمو والاعتماد."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {t.whyCards.map(([title, desc]) => (
              <motion.div
                key={title}
                whileHover={{ y: -6 }}
                className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-white/5"
              >
                <div className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700 dark:text-sky-300">
                  Value
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-24 md:py-32">
        <SectionTitle
          eyebrow={t.sections.trust}
          title="عناصر ثقة واضحة"
          description="واجهة خدمات لا تكفيها الجماليات فقط، بل تحتاج بنية تدعم القرار وتظهر المصداقية."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {t.trustCards.map(([title, desc], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.55 }}
              className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 shadow-[0_0_18px_rgba(14,165,233,0.6)]" />
                <div>
                  <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                  <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
