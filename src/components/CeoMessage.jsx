import { useLanguage } from "../context/LanguageContext";

export default function CeoMessage() {
  const { t } = useLanguage();
  return (
    <section id="message" className="ceo">
      <div className="ceo-in">
        <h2 className="disp">{t.ceoH}</h2>
        <blockquote>{t.ceo}</blockquote>
        <cite>{t.ceoBy}</cite>
      </div>
    </section>
  );
}
