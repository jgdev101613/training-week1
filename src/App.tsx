import Nav from "./components/Nav";
import CustomCursor from "./components/CustomCursor";
import Hero from "./components/Hero";
import Problems from "./components/Problems";
import Services from "./components/Services";
import Process from "./components/Process";
import Proof from "./components/Proof";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <Problems />
        <Services />
        <Process />
        <Proof />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
