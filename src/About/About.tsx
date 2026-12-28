import { Link } from "react-router-dom";
import SEO from "../Elements/SEO";


const About = () => {
  return (
    <main className="overflow-hidden bg-white text-[#101638]">
<SEO
  title="About Approach"
  description="Discover the story behind Approach and how we combine creative design and modern web development to build meaningful digital experiences."
  path="/about"
/>
     
{/* ABOUT INTRODUCTION - BACKGROUND IMAGE */}
<section className="relative isolate flex min-h-100 items-center overflow-hidden bg-accent px-6 py-15 md:px-12 lg:min-h-100 lg:px-16">

  {/* Background Image */}
  <div
    className="absolute inset-0 -z-20 bg-contain bg-center"
    style={{
      backgroundImage:
        "url(/about-page1.jpg)",
    }}
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 -z-10 bg-accent/60" />
  {/* Purple Gradient */}
  <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-[#060606]/95 via-accent/55 to-white" />

  {/* Content */}
  <div className="mx-auto w-full max-w-7xl">

    <div className="max-w-3xl">

      <h1 className="mt-7 font-Nunito text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl lg:text-5xl">
         About  
        <span className="ml-3 font-Kalam text-accent">
          Approach
        </span>
      </h1>

      <p className="mt-8 max-w-7xl font-Serif text-base leading-8 text-white/80 md:text-lg md:leading-9">
        Approach is a web design and development agency dedicated
        to creating modern, professional and engaging websites
        tailored to the unique needs of every business, professional
        and creative. From custom website design and front-end
        development to responsive layouts, interactive elements and
        functional user experiences, we focus on turning ideas into
        well-crafted digital solutions that reflect your identity
        and communicate your value.
      </p>

      <p className="mt-5 max-w-2xl font-Serif text-base leading-8 text-white/65 md:text-lg md:leading-9">
        Whether you need a professional business website, a personal
        portfolio, a focused landing page or a complete website
        redesign, Approach combines creativity, modern technologies
        and attention to detail to deliver websites that are visually
        appealing, easy to navigate and built around your goals.
      </p>

      <Link
        to="/services"
        className="group mt-9 inline-flex items-center gap-4 rounded-full bg-accent px-6 py-4 font-Nunito text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-accent"
      >
        Explore our services

      </Link>

    </div>
  </div>
</section>


      {/* STORY, VISION, MISSION & VALUES */}
    
{/* WHAT DEFINES US */}
<section className="bg-white px-6 py-20 md:px-12 lg:px-40 lg:py-24">
  <div className="mx-auto max-w-7xl">

    {/* Heading */}
    <div className="mb-16 max-w-2xl">
      <h2 className="mt-4 font-Nunito text-3xl font-bold leading-tight tracking-tight text-dark md:text-4xl">
        What defines us
      </h2>
    </div>

    {/* Principles */}
    <div className="space-y-14 md:space-y-16">

      <div className="max-w-5xl">
        <h3 className="font-Kalam text-2xl font-bold text-accent md:text-3xl">
          1. Our story
        </h3>

        <p className="mt-4 max-w-4xl font-Nunito text-base leading-8 text-secondary md:text-lg">
          Approach was created with a simple goal: to turn ideas into professional, meaningful websites. By combining creative design and modern web development, we help businesses, professionals and creatives build a stronger online presence through business websites, portfolios, landing pages and website redesigns tailored to their needs.
         </p>
      </div>

      <div className="max-w-5xl">
        <h3 className="font-Kalam text-2xl font-bold text-accent md:text-3xl">
          2. Our vision

        </h3>

        <p className="mt-4 max-w-4xl font-Nunito text-base leading-8 text-secondary md:text-lg">
          Our vision is to make professional websites accessible to businesses, professionals and creatives. we aim to create meaningful digital experiences that help people showcase their work, connect with their audience and grow their online presence.
        </p>
      </div>

      <div className="max-w-5xl">
        <h3 className="font-Kalam text-2xl font-bold text-accent md:text-3xl">
          3. Our mission
        </h3>

        <p className="mt-4 max-w-4xl font-Nunito text-base leading-8 text-secondary md:text-lg">
          Our mission is to transform ideas into modern, functional and visually engaging websites. we focus on combining thoughtful design, reliable development and attention to detail to create digital solutions that meet each client's needs and goals.
        </p>
      </div>

      <div className="max-w-5xl">
        <h3 className="font-Kalam text-2xl font-bold text-accent md:text-3xl">
          4. Our values
        </h3>

        <p className="mt-4 max-w-4xl font-Nunito text-base leading-8 text-secondary md:text-lg">
          Our believe in creativity, quality, simplicity and reliability. Every project starts with understanding the client's needs and ends with a website built with care, attention to detail and a focus on delivering a positive user experience.
        </p>
      </div>

    </div>
  </div>
</section>


      {/* CONTACT */}
      <section className="px-6 pb-24 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-8 rounded-2xl bg-accent-light px-7 py-12 md:flex-row md:items-center md:px-12 md:py-14">

            <div>
              <span className="font-body text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Have a project in mind?
              </span>

              <h2 className="mt-4 font-Nunito text-3xl text-dark font-semibold md:text-4xl">
                Let's create something together.
              </h2>

              <p className="mt-4 max-w-xl font-Serif text-sm leading-7 text-dark/90">
                Tell us about your idea and let's find the right
                solution for your website.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-lg px-6 py-4 font-Nunito text-sm font-bold transition-all duration-300 bg-white text-accent hover:bg-white/60 hover:text-accent/80"
            >
              Get in touch
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
};

export default About;
