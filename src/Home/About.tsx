const About = () => {
  return (
    <section
      id="about"
      className="bg-accent-light px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-20">

        {/* Left: Section label */}
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white px-4 py-2 font-Nunito text-xs font-semibold uppercase tracking-widest text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" />
            About Approach
          </span>

          <h2 className="max-w-xl font-Nunito text-4xl font-bold leading-[1.15] tracking-[-0.045em] text-[#101638] md:text-5xl lg:text-6xl">
            A better approach to building your{" "}
            <span className="text-accent font-Kalam">online presence.</span>
          </h2>
        </div>

        {/* Right: Description */}
        <div className="flex flex-col items-start">
          <p className="max-w-xl font-Nunito text-base leading-8 text-secondary md:text-lg">
            Approach is a web development agency focused on creating modern,
            professional websites tailored to each business. From website
            design and development to responsive layouts and easy content
            management, we turn ideas into functional digital experiences
            built around your needs.
          </p>

          <a
            href="/about"
            className="group mt-8 inline-flex font-Kalam items-center gap-2 text-base font-bold underline decoration-accent decoration-2 underline-offset-8 transition-colors duration-300 hover:text-accent/80"
          >
            Learn more
          </a>
        </div>

      </div>
    </section>
  );
};

export default About;
