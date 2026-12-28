
import {
  ArrowUpRight,
  BriefcaseBusiness,
  PanelsTopLeft,
  MonitorSmartphone,
  RefreshCw,
  Check,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../Elements/SEO";

const services = [
  {
    number: "01",
    title: "Business Websites",
    category: "Digital Presence",
    description:
      "Establish a professional online presence with a website that communicates your brand, presents your services and helps potential customers discover your business.",
    features: [
      "Custom website design",
      "Responsive layouts",
      "Service and company pages",
      "Contact forms",
      "SEO-friendly structure",
    ],
    icon: BriefcaseBusiness,
    accent: "from-purple-500/20 to-transparent",
  },
  {
    number: "02",
    title: "Portfolio Websites",
    category: "Personal Branding",
    description:
      "Showcase your work with a carefully designed portfolio that highlights your skills, projects and experience while giving visitors a reason to connect with you.",
    features: [
      "Personalized visual identity",
      "Project galleries",
      "About and experience sections",
      "Responsive design",
      "Contact and social links",
    ],
    icon: PanelsTopLeft,
    accent: "from-violet-500/20 to-transparent",
  },
  {
    number: "03",
    title: "Landing Pages",
    category: "Marketing & Conversion",
    description:
      "Present a product, service or campaign through a focused landing page designed to communicate your message clearly and encourage visitors to take action.",
    features: [
      "Conversion-focused layout",
      "Clear calls to action",
      "Product or service presentation",
      "Responsive experience",
      "Contact or lead forms",
    ],
    icon: MonitorSmartphone,
    accent: "from-indigo-500/20 to-transparent",
  },
  {
    number: "04",
    title: "Website Redesign & Maintenance",
    category: "Website Improvement",
    description:
      "Give your existing website a fresh direction. Improve its visual presentation, usability and responsive behavior while addressing the issues affecting its experience.",
    features: [
      "Visual redesign",
      "Layout and usability improvements",
      "Mobile responsiveness",
      "Content updates",
      "Maintenance based on project needs",
    ],
    icon: RefreshCw,
    accent: "from-fuchsia-500/20 to-transparent",
  },
];

const Services = () => {
  return (
    <main className="overflow-hidden">
      <SEO
  title="Web Design & Development Services"
  description="Explore our business websites, portfolio websites, landing pages and website redesign services tailored to your needs."
  path="/services"
/>
      {/* HERO */}
      <section className="relative px-6 pb-20 pt-32 md:px-12 lg:px-16 lg:pb-28 lg:pt-40">

        <div className="pointer-events-none absolute -right-40 top-0 h-125 w-125 rounded-full bg-[#6138dd]/15 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">

          <span className="mb-6 inline-flex items-center gap-3 font-body text-xs font-semibold uppercase tracking-[0.25em] text-[#a58cff]">
            <span className="h-px w-8 bg-[#6138dd]" />
            What We Do
          </span>

          <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_0.6fr]">

            <div>
              <h1 className="max-w-4xl font-Nunito text-5xl font-semibold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
                Digital solutions.
                <span className="block text-[#9477ff]">
                  Built around you.
                </span>
              </h1>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-md font-Serif text-base leading-8 text-white/60 md:text-lg">
                From establishing your online presence to improving an
                existing website, we create digital experiences that help
                your ideas move forward.
              </p>

              <Link
                to="/contact"
                className="group mt-7 inline-flex items-center gap-3 font-Nunito text-sm font-semibold text-white transition-colors hover:text-[#a58cff]"
              >
                Discuss your project
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6138dd] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            </div>

          </div>

          <div className="mt-16 h-px w-full bg-white/10" />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-body text-xs uppercase tracking-widest text-white/40">
              Our expertise
            </p>
            <p className="font-body text-xs text-white/40">
              Design / Development / Digital Experience
            </p>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="relative px-6 pb-24 md:px-12 lg:px-16 lg:pb-32">

        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#4C154C]/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#9477ff]">
                What we offer
              </span>

              <h2 className="mt-4 font-Nunito text-3xl font-semibold md:text-4xl">
                Services designed to make
                <span className="text-[#9477ff]"> an impact.</span>
              </h2>
            </div>

            <p className="max-w-sm font-Serif text-sm leading-7 text-white/50">
              Every project has different requirements. Explore our services
              and find the right starting point for your next idea.
            </p>
          </div>

          <div className="space-y-5">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-6 transition-all duration-500 hover:border-[#6138dd]/50 hover:bg-white/5 md:p-9 lg:p-11"
                >

                  <div
                    className={`pointer-events-none absolute inset-0 bg-linear-to-r ${service.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                  />

                  <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

                    {/* Service title */}
                    <div>
                      <div className="mb-8 flex items-center justify-between">
                        <span className="font-Nunito text-sm text-white/40">
                          {service.number} / 04
                        </span>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/4 text-[#a58cff] transition-all duration-300 group-hover:border-[#6138dd]/50 group-hover:bg-[#6138dd]/15">
                          <Icon size={23} strokeWidth={1.5} />
                        </div>
                      </div>

                      <span className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9477ff]">
                        {service.category}
                      </span>

                      <h3 className="mt-4 max-w-sm font-Nunito text-2xl font-semibold leading-tight md:text-3xl">
                        {service.title}
                      </h3>
                    </div>

                    {/* Service details */}
                    <div>
                      <p className="max-w-2xl font-Serif text-base leading-8 text-white/60">
                        {service.description}
                      </p>

                      <div className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-3"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6138dd]/20 text-[#a58cff]">
                              <Check size={12} />
                            </span>

                            <span className="font-body text-sm text-white/75">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Link
                        to="/contact"
                        className="group/link mt-9 inline-flex items-center gap-3 border-b border-white/20 pb-2 font-Nunito text-sm font-semibold text-white transition-all duration-300 hover:border-[#9477ff] hover:text-[#a58cff]"
                      >
                        Discuss this service
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                        />
                      </Link>
                    </div>

                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 md:px-12 lg:px-16 lg:pb-32">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#6138dd] px-7 py-16 md:px-14 md:py-20">

          <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full border-60 border-white/6" />

          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-white/10 blur-[100px]" />

          <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">

            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                Have something in mind?
              </span>

              <h2 className="mt-5 max-w-2xl font-Nunito text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
                Let's build something worth remembering.
              </h2>

              <p className="mt-5 max-w-lg font-Serif text-base leading-7 text-white/70">
                Tell us about your idea. We'll help you find the right
                approach for your project.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-white px-6 py-4 font-Nunito text-sm font-semibold text-[#6138dd] transition-all duration-300"
            >
              Start a Project
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Services;
