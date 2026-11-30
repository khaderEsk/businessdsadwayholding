import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function CompanyModal({ company, onClose }) {
  const { t, lang } = useLanguage();

  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="modal" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {/* <span className="mono">{company.monogram}</span> */}
        <img src={company.monogram} alt={company.name[lang]} width="60" height="50" />
        <h3 className="disp" style={{ fontSize: "2rem", margin: "14px 0 0" }}>
          {company.name[lang]}
        </h3>
        <small style={{ color: "var(--brass)", fontWeight: 600 }}>{company.category[lang]}</small>
        <p>{company.description[lang]}</p>
        <div className="chips">
          {company.tags[lang].map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button className="pill" autoFocus onClick={onClose}>
          {t.close}
        </button>
        <a
          className="visit-link"
          href={company.vist}
          target="_blank"
          rel="noopener noreferrer">
          {t.visit} WebSite ↗
        </a>
      </div>
    </div>
  );
}
