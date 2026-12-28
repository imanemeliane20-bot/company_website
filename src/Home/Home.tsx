import Services from "./Services";
import Process from "./Process";
import Pricing from "./Pricing";
import HomeFAQ from "./HomeFAQ";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";
import SEO from "../Elements/SEO";

const Home = () => {

  return (
    <>
      <SEO
        title="Creative Web Design & Development"
        description="Approach creates professional business websites, portfolios, landing pages and custom web experiences for businesses and creatives."
        path="/"
      />
      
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
