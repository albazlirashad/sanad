import { NavLink, Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

const navClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm transition ${
    isActive
      ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
      : "text-slate-700 hover:bg-slate-900 hover:text-white dark:text-slate-300 dark:hover:bg-white/10"
  }`;

export default function TopNav() {
  const { t, lang, toggleLang } = useLang();
  const { dark, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-900/5 bg-white/75 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/70">
      <div className="page-shell flex items-center justify-between gap-4 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-500 text-lg font-bold text-white shadow-soft">
            S
          </div>
          <div className="leading-tight">
            <div className="text-lg font-semibold text-slate-950 dark:text-white">{t.brand}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{t.tagline}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" className={navClass}>{t.nav.home}</NavLink>
          <NavLink to="/services" className={navClass}>{t.nav.services}</NavLink>
          <NavLink to="/projects" className={navClass}>{t.nav.projects}</NavLink>
          <NavLink to="/about" className={navClass}>{t.nav.about}</NavLink>
          <NavLink to="/contact" className={navClass}>{t.nav.contact}</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            {lang === "ar" ? "EN" : "AR"}
          </button>
          <button
            onClick={toggleTheme}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
}
