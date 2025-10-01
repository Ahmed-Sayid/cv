import About from "./components/about";
import Education from "./components/education";
import Experience from "./components/experience";
import Footer from "./components/footer";
import Hero from "./components/hero";
import Navbar from "./components/navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <section id="hero">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="education" >
        <Education />
      </section>
      <section id="experience">
        <Experience />
      </section>
      <section id="footer">
        <Footer />
      </section>
    </main>
  );
}
