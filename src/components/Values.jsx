import { useLanguage } from "../context/LanguageContext";

export default function Values() {
  const { t } = useLanguage();
  return (
    <section id="values">
      <h2 className="disp">{t.valsH}</h2>
      <div className="vals">
        {t.vals.map(([title, text]) => (
          <div className="val" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
