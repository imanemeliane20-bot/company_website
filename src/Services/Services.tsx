import { useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Globe2,
  LayoutTemplate,
  RefreshCw,
  Smartphone,
  MousePointer2,
  Menu,
} from "lucide-react";
import {
  Link,
  useLocation,
  useSearchParams,
} from "react-router-dom";

import SEO from "../Elements/SEO";
import Pricing from "../Home/Pricing";

const services = [
  {
    number: "01",
    id: "creation",
    title: "Website Creation",
    description:
      "From the first idea to the final launch. Get a website designed and developed around your business, your audience and what you want to achieve.",

    types: [
      "Business Websites",
      "Portfolio Websites",
      "Landing Pages",
      "Custom Websites",
    ],

    features: [
      "Custom website design",
      "Responsive development",
      "Contact form integration",
      "SEO-friendly structure",
      "Content integration",
    ],

    icon: Globe2,
  },
  {
    number: "02",
    id: "redesign",
    title: "Website Redesign",
    description:
      "Your website should grow with your business. Refresh its appearance, improve the experience and give your visitors a better reason to stay.",

    types: [
      "Visual Redesign",
      "Mobile Optimization",
      "Layout Improvements",
      "Website Restructuring",
    ],

    features: [
      "Modern visual design",
      "Improved user experience",
      "Responsive layouts",
      "Content restructuring",
      "Performance improvements",
    ],

    icon: RefreshCw,
  },
];

const WebsitePreview = () => {
  return (
    <div className="relative flex min-h-84 items-center justify-center lg:min-h-115">

      {/* Background */}
      <div className="absolute inset-0 rounded-[2.5rem] bg-accent-light" />

      <div className="absolute left-8 top-10 h-20 w-20 rounded-full border border-accent/15 md:h-32 md:w-32" />

      <div className="absolute bottom-8 right-8 h-32 w-32 rounded-full bg-accent/10 blur-3xl" />

      {/* Desktop website */}
      <div className="absolute left-[5%] top-[16%] w-[78%] -rotate-6 overflow-hidden rounded-xl border border-accent-light bg-white shadow-[0_25px_70px_rgba(31,22,73,0.15)] transition-transform duration-700 hover:rotate-0">

        {/* Browser bar */}
        <div className="flex items-center gap-1.5 border-b border-gray-100 px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-gray-300" />
          <span className="h-2 w-2 rounded-full bg-gray-300" />
          <span className="h-2 w-2 rounded-full bg-gray-300" />

          <span className="mx-auto rounded bg-gray-100 px-5 py-1 text-[7px] text-gray-400">
            yourwebsite.com
          </span>
        </div>

        {/* Website content */}
        <div className="p-5 md:p-7">

          <div className="flex items-center justify-between">
            <span className="font-Nunito text-xs font-black text-dark md:text-base">
              studio.
            </span>

            <Menu size={13} className="text-dark" />
          </div>

          <div className="mt-7 grid grid-cols-2 items-center gap-3 md:mt-10">

            <div>
              <p className="text-[7px] uppercase tracking-widest text-gray-400 md:text-[9px]">
                Design for tomorrow
              </p>

              <h3 className="mt-2 font-Nunito text-xl font-bold leading-tight text- md:text-3xl">
                Make it
                <br />
                <span className="text-accent">matter.</span>
              </h3>

              <div className="mt-3 h-1 w-16 rounded-full bg-gray-200 md:w-24" />
              <div className="mt-1.5 h-1 w-12 rounded-full bg-gray-100 md:w-20" />

              <div className="mt-4 w-fit rounded-full bg-accent px-3 py-1.5 text-[7px] text-white md:px-4 md:py-2 md:text-[9px]">
                Discover more
              </div>
            </div>

            <div className="relative flex aspect-4/5 items-center justify-center overflow-hidden rounded-lg bg-accent-light">

              <div className="h-[65%] w-[65%] rotate-12 rounded-t-full bg-accent" />

              <div className="absolute h-[40%] w-[40%] -rotate-12 rounded-full border-12 border-white/50 md:border-20" />
            </div>

          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 md:mt-8">
            <div className="h-6 rounded bg-gray-100 md:h-10" />
            <div className="h-6 rounded bg-gray-100 md:h-10" />
            <div className="h-6 rounded bg-gray-100 md:h-10" />
          </div>

        </div>
      </div>

      {/* Mobile website */}
      <div className="absolute bottom-[10%] right-[5%] w-[29%] rotate-12 rounded-[1.3rem] border-4 border-dark bg-white p-2 shadow-2xl transition-transform duration-700 hover:rotate-0 md:rounded-[1.7rem] md:border-[6px] md:p-3">

        <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-dark" />

        <div className="flex items-center justify-between">
          <span className="text-[6px] font-black text-dark md:text-[9px]">
            studio.
          </span>

          <Menu size={8} className="text-dark" />
        </div>

        <div className="mt-4 flex aspect-square items-center justify-center rounded-md bg-accent-light">

          <div className="h-2/3 w-2/3 rounded-t-full bg-accent" />

        </div>

        <h4 className="mt-3 font-Nunito text-xs font-bold leading-tight text-dark md:text-lg">
          Make it
          <br />
          <span className="text-accent">matter.</span>
        </h4>

        <div className="mt-2 h-1 w-3/4 rounded-full bg-gray-200" />

        <div className="mb-4 mt-2 w-fit rounded-full bg-accent px-2 py-1 text-[5px] text-white md:text-[7px]">
          Discover more
        </div>

      </div>

      {/* Floating label */}
      <div className="absolute bottom-[8%] left-[7%] flex -rotate-3 items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-lg">

        <Smartphone size={15} className="text-accent" />

        <span className="font-Nunito text-xs font-semibold text-">
          Made for every screen.
        </span>

      </div>

      <MousePointer2
        size={25}
        className="absolute right-[4%] top-[10%] rotate-[-20deg] text-accent"
        fill="currentColor"
      />

    </div>
  );
};

const Services = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const activeService =
    searchParams.get("service") === "redesign"
      ? "redesign"
      : "creation";

  useEffect(() => {
    if (location.hash !== "#pricing") return;

    const frame = requestAnimationFrame(() => {
      document
        .getElementById("services-pricing")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    });

    return () => cancelAnimationFrame(frame);
  }, [location.hash, location.search]);

  return (
    <main className="overflow-hidden bg-white text-dark">

      <SEO
        title="Website Creation & Redesign Services"
        description="Explore Approach's website creation and redesign services. We build business websites, portfolios and landing pages, and improve existing websites."
        path="/services"
      />

      {/* HERO */}
      <section className="px-6 pb-20 pt-15 lg:px-16 lg:pb-28 lg:pt-10">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">

          {/* Left */}
          <div>

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-accent-light px-4 py-2">

              <span className="h-2 w-2 rounded-full bg-accent" />

              <span className="font-Nunito text-xs font-semibold text-accent">
                Website design & development
              </span>

            </div>

            <h1 className="font-Nunito text-5xl font-bold leading-[1.05] tracking-tighter text-dark sm:text-6xl lg:text-[76px]">

              Websites built
              <br className="hidden md:block" />
              {" "}to

              <span className="mt-2 block font-Kalam font-normal tracking-normal text-accent">
                move you forward.
              </span>

            </h1>

            <p className="mt-7 max-w-lg font-Serif text-base leading-8 text-secondary md:text-lg">
              Create a new website or transform the one you already
              have. Designed around your goals, built for real
              people, and ready for what comes next.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">

              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-4 font-Nunito text-sm font-bold text-white transition-all duration-300 hover:bg-"
              >
                Start a project

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#our-services"
                className="group inline-flex items-center gap-2 font-Nunito text-sm font-semibold text- transition-colors hover:text-accent"
              >
                Explore services

                <ArrowDown
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>

            </div>

          </div>

          {/* Right */}
          <WebsitePreview />

        </div>

      </section>

      {/* SERVICE INTRO */}
      <section
        id="our-services"
        className="scroll-mt-24 px-6 pb-12 md:px-12 lg:px-16"
      >

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 border-b border-accent-light pb-10 md:flex-row md:items-end">

          <div>

            <span className="font-Kalam text-xl text-accent">
              What we do
            </span>

            <h2 className="mt-2 font-Nunito text-4xl font-bold tracking-tight text-dark md:text-5xl">
              The right website.
              <br />
              <span className="text-secondary">
                The right approach.
              </span>
            </h2>

          </div>

          <p className="max-w-sm font-Serif text-base leading-7 text-secondary">
            Two services. Different starting points. One goal:
            creating a website that works for you.
          </p>

        </div>

      </section>

      {/* SERVICES */}
      <section className="px-6 pb-24 md:px-12 lg:px-16 lg:pb-32">

        <div className="mx-auto max-w-7xl">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="group grid gap-10 border-b border-accent-light py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-16"
              >

                {/* Left */}
                <div>

                  <div className="flex items-center gap-3">

                    <span className="font-Kalam text-2xl text-accent">
                      / {service.number}
                    </span>

                    <span className="h-px w-10 bg-accent/30" />

                  </div>

                  <div className="mt-5 flex items-center gap-4">

                    <h3 className="font-Nunito text-3xl font-bold tracking-tight text-dark md:text-4xl">
                      {service.title}
                    </h3>

                    <Icon
                      size={28}
                      strokeWidth={1.5}
                      className="hidden shrink-0 text-accent md:block"
                    />

                  </div>

                  <p className="mt-5 max-w-md font-Serif text-base leading-8 text-secondary">
                    {service.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">

                    {service.types.map((type) => (
                      <span
                        key={type}
                        className="rounded-full bg-accent-light px-4 py-2 font-Nunito text-xs font-semibold text-accent"
                      >
                        {type}
                      </span>
                    ))}

                  </div>

                </div>

                {/* Right */}
                <div className="flex flex-col justify-between rounded-2xl bg-accent-light p-7 md:p-9">

                  <div>

                    <div className="mb-6 flex items-center gap-2">

                      <LayoutTemplate
                        size={19}
                        className="text-accent"
                      />

                      <h4 className="font-Nunito text-sm font-bold uppercase tracking-wider text-dark">
                        What's included
                      </h4>

                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">

                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-3"
                        >

                          <Check
                            size={17}
                            strokeWidth={2}
                            className="shrink-0 text-accent"
                          />

                          <span className="font-Serif text-sm text-secondary">
                            {feature}
                          </span>

                        </div>
                      ))}

                    </div>

                  </div>

                  <Link
                    to={`/services?service=${service.id}#pricing`}
                    className="group/link mt-10 flex items-center justify-between border-t border-accent-light pt-5 font-Nunito text-sm font-bold text-dark transition-colors hover:text-accent"
                  >

                    Explore packages

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/20 text-accent transition-all duration-300 group-hover/link:bg-accent group-hover/link:text-white">

                      <ArrowUpRight size={18} />

                    </span>

                  </Link>

                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* PRICING */}
      <div
        id="services-pricing"
        className="scroll-mt-20"
      >

        <Pricing
          key={activeService}
          initialTab={activeService}
        />

      </div>

      {/* FINAL CTA */}
      <section className="px-6 pb-24 pt-24 md:px-12 lg:px-16 lg:pb-32">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-4xl bg-dark px-8 py-16 md:px-16 md:py-20">

            <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border-60 border-white/5" />

            <div className="pointer-events-none absolute -bottom-32 right-20 h-80 w-80 rounded-full bg-accent/30 blur-[120px]" />

            <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">

              <div>

                <span className="font-Kalam text-2xl text-accent">
                  Your next step
                </span>

                <h2 className="mt-3 max-w-2xl font-Nunito text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">

                  Good things start
                  <br />

                  <span className="text-accent">
                    with a conversation.
                  </span>

                </h2>

                <p className="mt-5 max-w-lg font-Serif text-base leading-7 text-white/60">
                  Tell us what you're working on and let's find
                  the right approach for your website.
                </p>

              </div>

              <Link
                to="/contact"
                className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-white px-7 py-4 font-Nunito text-sm font-bold text- transition-all duration-300 hover:bg-accent hover:text-white"
              >

                Let's talk

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Services;