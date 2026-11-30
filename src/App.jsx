import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Indicators from "./components/Indicators";
import Values from "./components/Values";
import CeoMessage from "./components/CeoMessage";
import Companies from "./components/Companies";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Indicators />
        <Values />
        <CeoMessage />
        <Companies />
      </main>
      <Footer />
    </>
  );
}
