import { Fragment } from "react";
import {
  ArrowRight,
  Check,
  Minus,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../Elements/SEO";

const packages = [
  {
    name: "Basic",
    slug: "basic",
    price: 70,
    description: "A simple and professional starting point.",
    recommended: false,
  },
  {
    name: "Standard",
    slug: "standard",
    price: 85,
    description: "More flexibility and functionality.",
    recommended: true,
  },
  {
    name: "Premium",
    slug: "premium",
    price: 100,
    description: "Advanced functionality and integrations.",
    recommended: false,
  },
];

const comparison = [
  {
    category: "Project overview",
    features: [
      {
        name: "Number of pages",
        values: ["Up to 3 pages", "Up to 6 pages", "Up to 10 pages"],
      },
      {
        name: "Delivery time",
        values: ["1 day", "3 days", "6 days"],
      },
      {
        name: "Revisions",
        values: ["2 revisions", "3 revisions", "Unlimited"],
      },
      {
        name: "Responsive website",
        values: [true, true, true],
      },
    ],
  },
  {
    category: "Design & development",
    features: [
      {
        name: "Custom visual design",
        values: [true, true, true],
      },
      {
        name: "Custom section layouts",
        values: [false, true, true],
      },
      {
        name: "Advanced interactive elements",
        values: [false, false, true],
      },
    ],
  },
  {
    category: "Features & integrations",
    features: [
      {
        name: "Contact form",
        values: ["Standard", "Advanced", "Advanced"],
      },
      {
        name: "Social media links",
        values: [true, true, true],
      },
      {
        name: "SEO-friendly structure",
        values: [false, true, true],
      },
      {
        name: "Editable content file",
        values: [false, true, true],
      },
      {
        name: "Database integration",
        values: [false, false, true],
      },
      {
        name: "Admin dashboard",
        values: [false, false, true],
      },
      {
        name: "Third-party integrations",
        values: [false, false, true],
      },
    ],
  },
];

const ComparePackages = () => {
  return (
    <main className="overflow-hidden bg-white">
      <SEO
        title="Compare Website Packages"
        description="Compare Basic, Standard and Premium website creation packages by Approach and find the right solution for your project."
        path="/compare-packages"
      />

      {/* HERO */}
      <section className="px-5 pb-10 pt-24 md:px-10 lg:pt-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1.5 font-Nunito text-[10px] font-bold uppercase tracking-widest text-accent">
            <Sparkles size={13} />
            Find your perfect fit
          </span>

          <h1 className="font-Nunito text-4xl font-bold leading-[1.1] tracking-tight text-[#101638] md:text-5xl">
            Compare your{" "}
            <span className="font-Kalam font-semibold text-accent">
              options.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-md font-Nunito text-sm leading-6 text-secondary">
            Compare what is included in each package and
            choose the right starting point for your website.
          </p>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="px-5 pb-16 md:px-10 lg:pb-20">
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="font-Nunito text-[10px] font-bold uppercase tracking-widest text-accent">
                Website creation
              </p>

              <h2 className="mt-1 font-Nunito text-xl font-bold text-[#101638] md:text-2xl">
                Side-by-side comparison
              </h2>
            </div>

            <p className="hidden font-Nunito text-xs text-secondary md:block">
              All prices in USD
            </p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#e9eaf0]">
            <table className="w-full min-w-162 border-separate border-spacing-0">
              <thead>
                <tr>
                  <th className="w-[28%] p-4 text-left align-bottom md:p-5">
                    <span className="font-Nunito text-xs font-medium text-secondary">
                      What's included
                    </span>
                  </th>

                  {packages.map((plan) => (
                    <th
                      key={plan.slug}
                      className={`w-[24%] border-l p-4 text-left align-top md:p-5 ${
                        plan.recommended
                          ? "border-accent/20 bg-accent-light"
                          : "border-accent-light bg-white"
                      }`}
                    >
                      {plan.recommended ? (
                        <span className="mb-3 inline-flex rounded-full bg-accent px-2.5 py-1 font-Nunito text-[9px] font-bold uppercase tracking-wider text-white">
                          Most popular
                        </span>
                      ) : (
                        <span className="mb-3 block h-4.75" />
                      )}

                      <h3 className="font-Nunito text-lg font-bold text-dark">
                        {plan.name}
                      </h3>

                      <p className="mt-1.5 min-h-10 font-Nunito text-xs font-normal leading-5 text-secondary">
                        {plan.description}
                      </p>

                      <div className="mt-4 flex items-start gap-1">
                        <span className="mt-1 font-Nunito text-base font-bold text-dark">
                          $
                        </span>

                        <span className="font-Nunito text-4xl font-bold leading-none tracking-tight text-dark">
                          {plan.price}
                        </span>
                      </div>

                      <p className="mt-1.5 font-Nunito text-[10px] font-normal text-secondary">
                        One-time payment
                      </p>

                      <Link
                        to={`/contact?service=creation&package=${plan.slug}`}
                        className={`group mt-4 flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 font-Nunito text-xs font-bold transition-all duration-300 ${
                          plan.recommended
                            ? "bg-accent text-white hover:bg-dark"
                            : "bg-dark text-white hover:bg-accent"
                        }`}
                      >
                        Choose {plan.name}

                        <ArrowRight
                          size={14}
                          className="shrink-0 transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparison.map((group) => (
                  <Fragment key={group.category}>
                    {/* CATEGORY */}
                    <tr>
                      <th
                        colSpan={4}
                        className="border-t border-accent-light bg-accent-light px-4 py-3 text-left font-Kalam text-[10px] font-bold uppercase tracking-widest text-[#101638]"
                      >
                        {group.category}
                      </th>
                    </tr>

                    {/* FEATURES */}
                    {group.features.map((feature) => (
                      <tr
                        key={feature.name}
                        className="transition-colors hover:bg-accent-light"
                      >
                        <th
                          scope="row"
                          className="border-t border-accent-light px-4 py-3 text-left font-Nunito text-xs font-semibold text-[#101638] md:text-sm"
                        >
                          {feature.name}
                        </th>

                        {feature.values.map((value, index) => (
                          <td
                            key={packages[index].slug}
                            className={`border-l border-t border-accent-light px-4 py-3 font-Nunito text-xs md:text-sm ${
                              packages[index].recommended
                                ? "bg-accent-light"
                                : ""
                            }`}
                          >
                            {typeof value === "boolean" ? (
                              value ? (
                                <span className="flex items-center gap-1.5">
                                  <Check
                                    size={17}
                                    strokeWidth={2.2}
                                    className="text-accent"
                                  />
                                  <span className="sr-only">
                                    Included
                                  </span>
                                </span>
                              ) : (
                                <span className="flex items-center gap-1.5">
                                  <Minus
                                    size={16}
                                    strokeWidth={1.8}
                                    className="text-accent-light"
                                  />
                                  <span className="sr-only">
                                    Not included
                                  </span>
                                </span>
                              )
                            ) : (
                              <span className="font-semibold text-dark">
                                {value}
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>

              <tfoot>
                <tr>
                  <td className="border-t border-accent-light p-4">
                    <p className="font-Nunito text-xs font-bold text-dark md:text-sm">
                      Ready to get started?
                    </p>
                  </td>

                  {packages.map((plan) => (
                    <td
                      key={plan.slug}
                      className={`border-l border-t border-accent-light p-4 ${
                        plan.recommended ? "bg-accent-light" : ""
                      }`}
                    >
                      <Link
                        to={`/contact?service=creation&package=${plan.slug}`}
                        className="group flex items-center justify-between gap-2 rounded-lg bg-dark px-3 py-2.5 font-Nunito text-xs font-bold text-white transition-colors hover:bg-accent"
                      >
                        Get started

                        <ArrowRight
                          size={14}
                          className="shrink-0 transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>

          {/* LEGEND */}
          <div className="mt-4 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-1.5">
              <Check size={15} className="text-accent" />
              <span className="font-Nunito text-[11px] text-secondary">
                Included
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <Minus size={15} className="text-accent-light" />
              <span className="font-Nunito text-[11px] text-secondary">
                Not included
              </span>
            </div>
          </div>

          <p className="mt-3 max-w-xl font-Nunito text-[11px] leading-5 text-secondary">
            Delivery begins once all required content and
            materials have been received. Additional features
            or requirements outside the selected package can
            be discussed separately.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-16 md:px-10 lg:pb-20">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-accent-light px-6 py-8 md:px-10 md:py-10">
          <div className="pointer-events-none absolute -right-20 -top-32 h-64 w-64 rounded-full bg-accent/30 blur-[90px]" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="font-Nunito text-[10px] font-bold uppercase tracking-widest text-dark/50">
                Still deciding?
              </span>

              <h2 className="mt-3 font-Nunito text-2xl font-bold leading-tight text-dark md:text-3xl">
                Not sure which package{" "}
                <span className="font-Kalam font-semibold text-accent">
                  is right for you?
                </span>
              </h2>

              <p className="mt-3 max-w-sm font-Nunito text-xs leading-6 text-dark/60 md:text-sm">
                Tell us what you have in mind, and we can
                discuss which solution best fits your project.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-3 font-Nunito text-xs font-bold text-white transition-all hover:bg-accent/90 hover:text-white"
            >
              Let's discuss your project

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ComparePackages;