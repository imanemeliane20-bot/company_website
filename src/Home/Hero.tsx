import { ArrowRight, Code2, MessagesSquare, Palette, Smartphone } from "lucide-react";

const Hero = () => {

  return (
    <>

      <section className="relative min-h-screen overflow-hidden bg-accent text-[#080d35]">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.7]"
          style={{
            backgroundImage:
              "url('./buildings2.jpg')",
          }}
        />

        {/* Background overlays */}
        <div className="absolute inset-0 bg-linear-to-b from-[#fcfcfc] via-[#fcf0f0]/85 to-[#fcf8f0]/0" />
        <div className="absolute inset-0 bg-white/10" />
        {/* Hero content */}
        <main className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] max-w-350 flex-col items-center px-3 pt-14 text-center lg:pt-16">

          {/* Intro label */}
          <div className="mb-2 inline-flex items-center gap-3 rounded-full border border-white/90 bg-white/80 px-3 py-3 shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-sm font-Nunito font-medium text-[#343b5c]">
              web development agency
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-275 lg:whitespace-nowrap text-3xl font-bold lg:text-6xl leading-[0.98] tracking-[-0.065em]">
            Launch your business online with
            <span className="ml-2 lg:ml-4 text-accent">confidence</span>.

            <span className="mt-4 block mx-auto font-Nunito italic font-normale tracking-[-0.045em]">

              <span className="mx-3 w-fit pr-5 whitespace-nowrap text-2xl font-bold lg:text-5xl bg-accent rounded-xl text-white">
                And content you manage yourself
              </span>


            </span>
          </h1>

          {/* Description */}
          <p className="mt-9 max-w-162 text-base leading-5 lg:leading-6 text-dark md:text-lg">
            From design to development, we build you a website around your business needs, with the freedom to manage and update your content yourself.
          </p>

          {/* Main CTA */}
          <div className="mt-12 flex w-full max-w-170 flex-col items-center gap-4 rounded-4xl">

            <div className="flex flex-1 items-center gap-3 py-1 text-left">

              <div className="mt-5 flex flex-wrap items-center gap-4">

                {/* Primary CTA */}
                <a
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-Nunito text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/25"
                >
                  Let's have a talk
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

                {/* Secondary CTA */}
                <a
                  href="/work"
                  className="group inline-flex items-center gap-3 rounded-full border border-[#101638]/15 bg-white/60 px-7 py-4 font-Nunito text-sm font-bold text-[#101638] transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                >
                  Explore our work
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

              </div>
            </div>
          </div>
        </main>
        {/* Trust / Value Proposition Bar */}
        <div className="hidden lg:block relative z-10 mx-auto w-[92%] max-w-340 pb-10">
          <div className="grid grid-cols-1 gap-5 rounded-3xl border border-white/90 bg-white/90 px-6 py-7 shadow-[0_15px_60px_rgba(15,30,80,0.10)] backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4 lg:rounded-full lg:px-10 lg:py-6">

            {/* Item 1 */}
            <div className="flex items-center gap-4 lg:justify-center lg:border-r lg:border-[#dce2ef]">
              <Palette size={27} strokeWidth={1.8} className="shrink-0 text-accent" />
              <div>
                <p className="font-Nunito text-base font-semibold text-[#101638]">
                  Tailored Design
                </p>
                <p className="text-xs text-secondary">
                  Built around your brand
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-center gap-4 lg:justify-center lg:border-r lg:border-[#dce2ef]">
              <Code2 size={27} strokeWidth={1.8} className="shrink-0 text-accent" />
              <div>
                <p className="font-Nunito text-base font-semibold text-[#101638]">
                  Custom Development
                </p>
                <p className="text-xs text-secondary">
                  Built for your needs
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-center gap-4 lg:justify-center lg:border-r lg:border-[#dce2ef]">
              <Smartphone size={27} strokeWidth={1.8} className="shrink-0 text-accent" />
              <div>
                <p className="font-Nunito text-base font-semibold text-[#101638]">
                  Responsive Design
                </p>
                <p className="text-xs text-secondary">
                  Made for every screen
                </p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex items-center gap-4 lg:justify-center">
              <MessagesSquare size={27} strokeWidth={1.8} className="shrink-0 text-accent" />
              <div>
                <p className="font-Nunito text-base font-semibold text-[#101638]">
                  Direct Communication
                </p>
                <p className="text-xs text-secondary">
                  Support throughout projects
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
