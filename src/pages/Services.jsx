import { motion } from "framer-motion";
import { useLang } from "../context/LanguageContext";
import SectionTitle from "../components/SectionTitle";
import GlassCard from "../components/GlassCard";

export default function Services() {
  const { t } = useLang();

  return (
    <section className="page-shell pt-32 pb-24 md:pt-36 md:pb-32">
      <SectionTitle
        eyebrow={t.sections.services}
        title="خدمات تنمو مع المنصة"
        description="بنية الخدمة هنا قابلة للتحول إلى سوق حقيقي لاحقًا مع إضافات وتفاصيل أكثر."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {t.services.map(([title, desc], i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.06 }}
          >
            <GlassCard className="h-full">
              <div className="mb-5 h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-500" />
              <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
