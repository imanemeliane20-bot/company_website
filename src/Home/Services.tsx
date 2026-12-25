
const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Professional websites that communicate your brand, showcase your business and help you connect with potential customers.",
    image:
      "/services_1.jpg",
    featured: true,
    imagePosition: "center",
  },
  {
    number: "02",
    title: "Landing Pages",
    description:
      "Focused landing pages designed to communicate your offer and turn visitors into customers.",
    image:
      "/services_4.jpg",
    featured: false,
    imagePosition: "center",
  },
  {
    number: "03",
    title: "Website Redesign",
    description:
      "Give your existing website a fresh direction with improved visuals and a better user experience.",
    image:
      "/services_2.jpg",
    featured: true,
    imagePosition: "center",
  },
  {
    number: "04",
    title: "Portfolio Websites",
    description:
      "Beautifully designed portfolio websites that put your work in the spotlight and help you make a lasting impression.",
    image:
      "/services_5.jpg",
    featured: false,
    imagePosition: "center",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="bg-white px-5 py-20 md:px-10 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-8xl">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-white px-3 py-1.5 font-Nunito text-[11px] font-bold uppercase tracking-widest text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Our Services
          </span>

          <h2 className="font-Nunito text-3xl font-bold leading-tight tracking-tighter text-dark md:text-5xl">
            Digital solutions
            <span className="block font-semibold font-Kalam text-accent">
              built around your needs.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-Nunito text-sm leading-7 text-secondary md:text-base">
            From business websites to creative portfolios, we build
            digital experiences that help your brand grow online.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.number}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${service.featured
                  ? "border-[#e4e2f8] bg-accent text-white"
                  : "border-[#e9eaf0] bg-[#fafafd] text-dark hover:border-accent/30"
                }`}
            >
              {/* Service information */}
              <div className="mt-2">
                <h3 className="mt-2 font-Nunito text-xl font-bold tracking-tight sm:text-2xl">
                  {service.title}
                </h3>

                <p
                  className={`mt-3 min-h-24 font-Nunito text-xs leading-6 sm:text-sm ${service.featured
                      ? "text-white/70"
                      : "text-secondary"
                    }`}
                >
                  {service.description}
                </p>
              </div>

              {/* Service image */}
              <div
                className={`relative mt-5 h-48 overflow-hidden rounded-xl ${service.featured
                    ? "bg-accent"
                    : "bg-[#f0eef7]"
                  }`}
              >
                <img
                  src={service.image}
                  alt={`${service.title} preview`}
                  loading="lazy"
                  className={`h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105`}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col justify-between gap-1 rounded-2xl border border-[#e9eaf0] bg-[#fafafd] p-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <h3 className="font-Nunito text-base font-bold text-dark">
              Have a different project in mind?
            </h3>

            <p className="mt-1 font-Nunito text-xs text-secondary">
              Tell us what you need and let's find the right solution.
            </p>
          </div>

          <div className="space-x-4">
           
            <a
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-5 py-3 font-Nunito text-xs font-bold text-white transition-all hover:bg-accent/90"
            >
              Discuss your project
            </a>
             <a
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 font-Nunito text-xs font-bold text-accent border-dark/80 transition-all hover:text-accent/80 hover:bg-white/80"
            >
              See more details
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Services;
