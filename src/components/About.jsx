import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  const pillars = [
    { title: t.vis, text: t.visT },
    { title: t.mis, text: t.misT },
  ];

  return (
    <section id="about" className="about">
      <div className="two">
        <div>
          <h2 className="disp">{t.who}</h2>
          <p>{t.about}</p>
        </div>
        <div className="vm">
          {pillars.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
