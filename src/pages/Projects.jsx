import { motion } from "framer-motion";
import { useLang } from "../context/LanguageContext";
import SectionTitle from "../components/SectionTitle";
import GlassCard from "../components/GlassCard";

export default function Projects() {
  const { t } = useLang();

  return (
    <section className="page-shell pt-32 pb-24 md:pt-36 md:pb-32">
      <SectionTitle
        eyebrow={t.sections.projects}
        title="مجالات المنصة الأساسية"
        description="هذه القطاعات تمثل اتجاهًا أوليًا لسند ويمكن توسعتها لاحقًا حسب السوق."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {t.projects.map(([title, desc], i) => (
          <motion.div
            key={title}
            whileHover={{ y: -8, scale: 1.01 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
          >
            <GlassCard className="h-full">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-sky-700 dark:text-sky-300">
                0{i + 1}
              </div>
              <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
