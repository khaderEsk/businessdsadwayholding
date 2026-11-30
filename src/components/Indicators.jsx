import { useLanguage } from "../context/LanguageContext";
import useCountUp from "../hooks/useCountUp";

const FOUNDED_YEAR = "2025";
const TRADE_VALUE = 1_350_000_000;
const EMPLOYEES = 300;

export default function Indicators() {
  const { t } = useLanguage();
  const [tradeRef, trade] = useCountUp(TRADE_VALUE);
  const [staffRef, staff] = useCountUp(EMPLOYEES);

  return (
    <section id="indicators" style={{ paddingBlock: "clamp(30px,5vw,60px)" }}>
      <div className="stats">
        <div className="stat">
          <b>{FOUNDED_YEAR}</b>
          <span>{t.i1}</span>
        </div>
        <div className="stat">
          <span>{t.i2}</span>
          <b ref={tradeRef}>{trade.toLocaleString("en-US")}</b>
        </div>
        <div className="stat">
          <b ref={staffRef}>
            {staff}
            {t.plus}
          </b>
          <span>{t.i3}</span>
        </div>
      </div>
    </section>
  );
}
