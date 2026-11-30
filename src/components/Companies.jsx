import { useState } from "react";
import companies from "../data/companies.json";
import { useLanguage } from "../context/LanguageContext";
import CompanyModal from "./CompanyModal";

export default function Companies() {
  const { t, lang } = useLanguage();
  const [selected, setSelected] = useState(null);

  return (
    <section id="companies">
      <h2 className="disp">{t.coH}</h2>
     
      <div className="grid">
        {companies.map((company) => (
          <button key={company.id} className="co" onClick={() => setSelected(company)}>
              <img src={company.monogram} alt={company.name[lang]} width="60" height="50" />
            
            <h3>{company.name[lang]}</h3>
            <small>{company.category[lang]}</small>
            <p>{company.description[lang]}</p>
          </button>
        ))}
      </div>
      {selected && <CompanyModal company={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
