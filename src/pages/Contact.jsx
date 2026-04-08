import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import SectionTitle from "../components/SectionTitle";
import GlassCard from "../components/GlassCard";

export default function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="page-shell pt-32 pb-24 md:pt-36 md:pb-32">
      <SectionTitle
        eyebrow={t.sections.contact}
        title={t.contact.title}
        description={t.contact.desc}
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{t.contact.infoTitle}</h3>
          <div className="mt-6 space-y-4 text-slate-600 dark:text-slate-300">
            <p>WhatsApp: +967XXXXXXXXX</p>
            <p>Email: youremail@gmail.com</p>
            <p>{t.contact.location}</p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a
              href="https://wa.me/967XXXXXXXXX"
              className="inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5"
            >
              {t.contact.whatsapp}
            </a>
            <a
              href="mailto:youremail@gmail.com"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              {t.contact.email}
            </a>
          </div>
        </GlassCard>

        <form onSubmit={onSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-white/5">
          <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{t.contact.title}</h3>
          <div className="mt-6 space-y-4">
            <input
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              required
              placeholder={t.contact.name}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-900/70 dark:text-white"
            />
            <input
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              required
              type="email"
              placeholder={t.contact.emailField}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-900/70 dark:text-white"
            />
            <textarea
              value={form.message}
              onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              required
              rows="6"
              placeholder={t.contact.message}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-900/70 dark:text-white"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-950 px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60 dark:bg-white dark:text-slate-950"
          >
            {status === "sending" ? t.common.sending : t.common.send}
          </button>

          {status === "sent" && (
            <p className="mt-4 text-sm font-medium text-emerald-500">{t.common.messageSent}</p>
          )}
        </form>
      </div>
    </section>
  );
}
