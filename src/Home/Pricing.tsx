
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

type PricingPackage = {
  name: string;
  slug: string;
  description: string;
  price: number;
  delivery: string;
  pages?: string;
  revisions: string;
  features: string[];
  recommended: boolean;
};

const websitePackages: PricingPackage[] = [
  {
    name: "Basic",
    slug: "basic",
    description:
      "Everything you need to establish your online presence with a professional website.",
    price: 70,
    delivery: "1 day",
    pages: "Up to 3 pages",
    revisions: "2 revisions",
    features: [
      "Fully responsive website",
      "Up to 3 pages",
      "Blog section",
      "Social media integration",
      "Contact form",
    ],
    recommended: false,
  },
  {
    name: "Standard",
    slug: "standard",
    description:
      "More flexibility and functionality for businesses ready to build a stronger digital presence.",
    price: 85,
    delivery: "3 days",
    pages: "Up to 6 pages",
    revisions: "3 revisions",
    features: [
      "Everything in Basic",
      "Up to 6 pages",
      "Advanced contact forms",
      "Google Search indexing",
      "Editable content file",
    ],
    recommended: true,
  },
  {
    name: "Premium",
    slug: "premium",
    description:
      "A more complete digital solution with database integration and an administration dashboard.",
    price: 100,
    delivery: "6 days",
    pages: "Up to 10 pages",
    revisions: "Unlimited revisions",
    features: [
      "Everything in Standard",
      "Up to 10 pages",
      "Database integration",
      "Admin dashboard",
      "Google Search visibility",
    ],
    recommended: false,
  },
];

const landingPagePackages: PricingPackage[] = [
  {
    name: "Basic",
    slug: "landing-basic",
    description:
      "A clean and focused landing page to introduce your product, service or business.",
    price: 70,
    delivery: "1 day",
    revisions: "2 revisions",
    features: [
      "One-page website",
      "Responsive design",
      "Hero section",
      "About and services sections",
      "Contact information",
    ],
    recommended: false,
  },
  {
    name: "Standard",
    slug: "landing-standard",
    description:
      "A more engaging landing page with additional sections and interactive elements.",
    price: 85,
    delivery: "3 days",
    revisions: "3 revisions",
    features: [
      "Everything in Basic",
      "Custom section layouts",
      "Advanced animations",
      "Contact form integration",
      "Social media integration",
      "SEO-friendly structure",
    ],
    recommended: true,
  },
  {
    name: "Premium",
    slug: "landing-premium",
    description:
      "A complete landing page experience with advanced functionality and custom integrations.",
    price: 100,
    delivery: "6 days",
    revisions: "Unlimited revisions",
    features: [
      "Everything in Standard",
      "Advanced interactive elements",
      "Custom animations",
      "Advanced form integration",
      "Third-party integrations",
      "Performance optimization",
    ],
    recommended: false,
  },
];

const tabs = [
  {
    id: "business",
    label: "Business Websites",
    description: "Professional websites for businesses and organizations.",
    packages: websitePackages,
  },
  {
    id: "portfolio",
    label: "Redesign & Portfolio",
    description: "Showcase your work or give your existing website a new look.",
    packages: websitePackages,
  },
  {
    id: "landing",
    label: "Landing Pages",
    description: "Focused single-page experiences built around your goals.",
    packages: landingPagePackages,
  },
] as const;

type TabId = (typeof tabs)[number]["id"];

const Pricing = () => {
  const [activeTab, setActiveTab] = useState<TabId>("business");

  const selectedTab = tabs.find((tab) => tab.id === activeTab)!;
  const packages = selectedTab.packages;

  return (
    <section
      id="pricing"
      className="bg-white px-5 py-20 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/15 px-3 py-1.5 font-Nunito text-[11px] font-bold uppercase tracking-widest text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Pricing
          </span>

          <h2 className="font-Nunito text-3xl font-bold leading-tight tracking-tighter text-[#101638] md:text-5xl">
            Transparent pricing.
            <span className="ml-2 font-Kalam font-semibold text-accent">
              No hidden fees.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-Nunito text-sm leading-7 text-secondary lg:text-base">
            Choose the right solution for your project, with clear features
            and upfront pricing.
          </p>
        </div>

        {/* Service Tabs */}
        <div className="mb-10">
          <div
            role="tablist"
            aria-label="Choose a service type"
            className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-2xl bg-[#f5f4fa] p-2"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                id={`pricing-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls="pricing-panel"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-3 font-Nunito text-xs font-bold transition-all duration-300 sm:px-6 sm:text-sm ${
                  activeTab === tab.id
                    ? "bg-accent text-white shadow-md shadow-accent/20"
                    : "text-secondary hover:bg-white hover:text-accent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p
            key={activeTab}
            className="mt-4 text-center font-Nunito text-sm text-secondary"
          >
            {selectedTab.description}
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          id="pricing-panel"
          role="tabpanel"
          aria-labelledby={`pricing-tab-${activeTab}`}
          className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3"
        >
          {packages.map((plan) => (
            <article
              key={plan.slug}
              className={`relative flex flex-col rounded-2xl border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                plan.recommended
                  ? "border-accent shadow-[0_8px_30px_rgba(97,56,221,0.09)]"
                  : "border-[#e9eaf0] shadow-sm hover:border-accent/30"
              }`}
            >
              {/* Recommended Badge */}
              {plan.recommended && (
                <span className="absolute -top-3 right-5 rounded-full bg-accent px-3 py-1 font-Nunito text-[10px] font-bold uppercase tracking-wide text-white">
                  Most popular
                </span>
              )}

              {/* Package Name */}
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-Nunito text-lg font-bold text-[#101638]">
                  {plan.name}
                </h3>

                {plan.pages && (
                  <span className="rounded-full bg-[#f5f4fa] px-3 py-1 font-Nunito text-[10px] font-semibold text-secondary">
                    {plan.pages}
                  </span>
                )}

                {!plan.pages && (
                  <span className="rounded-full bg-[#f5f4fa] px-3 py-1 font-Nunito text-[10px] font-semibold text-secondary">
                    Single page
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="mt-3 min-h-15 font-Nunito text-xs leading-6 text-secondary">
                {plan.description}
              </p>

              {/* Price */}
              <div className="mt-5 flex items-end gap-1">
                <span className="mb-1 font-Nunito text-lg font-semibold text-[#101638]">
                  $
                </span>

                <span className="font-Nunito text-5xl font-bold leading-none tracking-[-0.06em] text-[#101638]">
                  {plan.price}
                </span>

                <span className="mb-1 ml-1 font-Nunito text-[11px] text-secondary">
                  / one-time payment
                </span>
              </div>

              {/* Delivery and Revisions */}
              <div className="my-5 flex items-center justify-between gap-2 border-y border-[#eeeef2] py-3">
                <div>
                  <p className="font-Nunito text-[10px] text-secondary">
                    Delivery
                  </p>
                  <p className="mt-1 font-Nunito text-xs font-bold text-[#101638]">
                    {plan.delivery}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-Nunito text-[10px] text-secondary">
                    Revisions
                  </p>
                  <p className="mt-1 font-Nunito text-xs font-bold text-[#101638]">
                    {plan.revisions}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div className="flex-1">
                <p className="mb-4 font-Nunito text-[10px] font-bold uppercase tracking-widest text-secondary">
                  What's included
                </p>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 font-Nunito text-xs leading-5 text-[#101638]"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/10">
                        <Check size={10} className="text-accent" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="mt-7 space-y-3">
                <Link
                  to={`/contact?service=${activeTab}&package=${plan.slug}`}
                  className="flex w-full items-center justify-between rounded-xl bg-accent px-4 py-3 font-Nunito text-xs font-bold text-white transition-all duration-300 hover:bg-[#101638]"
                >
                  Choose {plan.name}
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to={`/packages/${plan.slug}`}
                  className="flex items-center justify-center gap-1.5 font-Nunito text-xs font-semibold text-secondary transition-colors hover:text-accent"
                >
                  View package details
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;