import { useState } from "react";
import { SECTION_IDS } from "../constants/sections";
import { useLanguage } from "../context/LanguageContext";
import useScrollSpy from "../hooks/useScrollSpy";
import useScrolled from "../hooks/useScrolled";
import useTheme from "../hooks/useTheme";
import LogoMark from "./LogoMark";

export default function Header() {
  const { t, lang, toggleLanguage } = useLanguage();
  const { toggleTheme } = useTheme();
  const activeId = useScrollSpy(SECTION_IDS);
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const otherLang = lang === "ar" ? "en" : "ar";

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#top" onClick={closeMenu}>
        <img src="../../public/logo/Business.png" alt="" width="60" height="50" />
        <span className="disp brand-name">{t.brand}</span>
      </a>

      <nav className={`nav${menuOpen ? " is-open" : ""}`} aria-label="Main">
        {SECTION_IDS.map((id, index) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeId === id ? "is-active" : undefined}
            aria-current={activeId === id ? "true" : undefined}
            onClick={closeMenu}
          >
            {t.nav[index]}
          </a>
        ))}
      </nav>

      <div className="tools">
        <button className="pill" aria-label="Toggle theme" onClick={toggleTheme}>
          ◐
        </button>
        <button className="pill" lang={otherLang} onClick={toggleLanguage}>
          {t.lang}
        </button>
        <button
          className="pill burger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
