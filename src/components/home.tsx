import Navigation from "./Navigation";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";
import CustomCursor from "./CustomCursor";

function Home() {
  return (
    <div className="w-full min-h-screen bg-black cursor-none">
      <CustomCursor />
      <Navigation />
      <div id="home">
        <Hero />
      </div>
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default Home;