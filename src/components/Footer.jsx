import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer>
      <span className="disp" style={{ fontSize: "1.6rem" }}>{t.hero}</span>
      <small>{t.foot}</small>
    </footer>
  );
}
