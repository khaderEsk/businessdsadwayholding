import { useLanguage } from "../context/LanguageContext";

const RAY_OFFSETS = [-0.5, -0.25, -0.05, 0.05, 0.25, 0.5];
const HIGHLIGHTED_RAYS = [2, 3];

function Rays() {
  return (
    <svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {RAY_OFFSETS.map((offset, index) => (
        <path
          key={offset}
          className={`ray${HIGHLIGHTED_RAYS.includes(index) ? " b" : ""}`}
          style={{ animationDelay: `${index * 0.15}s` }}
          d={`M${500 + offset * 1400} 720 L${500 + offset * 120} 160`}
        />
      ))}
      <path className="ray" d="M300 160H700" />
    </svg>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero">
      <Rays />
      <div className="hero-in">
        <span className="yr">2026</span>
        <h1 className="disp">{t.hero}</h1>
        <p>{t.tag}</p>
        <a className="btn" href="#companies">
          {t.cta}
        </a>
      </div>
    </section>
  );
}
