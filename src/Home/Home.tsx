import Services from "./Services";
import Process from "./Process";
import Pricing from "./Pricing";
import HomeFAQ from "./HomeFAQ";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";

const Home = () => {

  return (
    <>
    <Hero />
    <Projects />
    <Pricing />
     <Process />
    <Services />
    <About />
    <HomeFAQ />

    </>
  );
};

export default Home;
