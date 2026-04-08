import { useLang } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-slate-200 bg-white/70 px-6 py-8 text-center text-sm text-slate-500 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-400">
      <div className="page-shell">{t.footer}</div>
    </footer>
  );
}
