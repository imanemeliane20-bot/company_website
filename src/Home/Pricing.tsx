import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
  Globe2,
  RefreshCw,
  Layers,
  Clock3,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";

type PricingPackage = {
  name: string;
  slug: string;
  description: string;
  price: number;
  delivery: string;
  pages: string;
  revisions: string;
  features: string[];
  recommended: boolean;
};

const packages: PricingPackage[] = [
  {
    name: "Basic",
    slug: "basic",
    description: "A simple and professional starting point for your online presence.",
    price: 70,
    delivery: "1 day",
    pages: "Up to 3 pages, including a landing page",
    revisions: "2 revisions",
    features: [
      "Responsive website",
      "Custom visual design",
      "Contact form",
      "Social media links",
    ],
    recommended: false,
  },
  {
    name: "Standard",
    slug: "standard",
    description: "More flexibility for a website with additional content and functionality.",
    price: 85,
    delivery: "3 days",
    pages: "Up to 6 pages",
    revisions: "3 revisions",
    features: [
      "Everything in Basic",
      "Custom section layouts",
      "Advanced contact forms",
      "SEO-friendly structure",
      "Editable content file",
    ],
    recommended: true,
  },
  {
    name: "Premium",
    slug: "premium",
    description: "A more complete website with advanced functionality and integrations.",
    price: 100,
    delivery: "6 days",
    pages: "Up to 10 pages",
    revisions: "Unlimited revisions",
    features: [
      "Everything in Standard",
      "Advanced interactive elements",
      "Database integration",
      "Admin dashboard",
      "Third-party integrations",
    ],
    recommended: false,
  },
];

const tabs = [
  {
    id: "creation",
    title: "Website Creation",
    description: "Build a new website from scratch.",
    icon: Globe2,
  },
  {
    id: "redesign",
    title: "Website Redesign",
    description: "Improve your existing website.",
    icon: RefreshCw,
  },
] as const;

type TabId = (typeof tabs)[number]["id"];

type PricingProps = {
  initialTab?: TabId;
};

const Pricing = ({
  initialTab = "creation",
}: PricingProps) => {
  const [activeTab, setActiveTab] =
    useState<TabId>(initialTab);
      const [selectedPackage, setSelectedPackage] =
    useState<PricingPackage | null>(null);
  return (
    <section
      id="pricing"
      className="bg-white px-5 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-2 font-Nunito text-[11px] font-bold uppercase tracking-widest text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Pricing
          </span>

          <h2 className="font-Nunito text-4xl font-bold leading-[1.1] tracking-tight text-dark lg:text-5xl">
            Transparent pricing.
            <span className="mt-2 font-Kalam font-semibold text-accent">
              No hidden fees.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg font-Nunito text-sm leading-7 text-secondary md:text-base">
            Whether you're starting from scratch or improving an
            existing website, find the right starting point for your project.
          </p>
        </div>

        {/* Service Selector */}
        <div className="mx-auto mb-12 grid max-w-2xl gap-3 sm:grid-cols-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSelectedPackage(null);
                }}
                className={`flex items-center cursor-pointer gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isActive
                    ? "border-accent bg-accent-light"
                    : "border-[#e9eaf0] bg-white hover:border-accent/40"
                }`}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    isActive
                      ? "bg-accent text-white"
                      : "bg-[#f5f4fa] text-accent"
                  }`}
                >
                  <Icon size={22} />
                </span>

                <div>
                  <h3
                    className={`font-Nunito text-sm font-bold ${
                      isActive ? "text-accent" : "text-dark"
                    }`}
                  >
                    {tab.title}
                  </h3>

                  <p className="mt-1 font-Nunito text-xs text-secondary">
                    {tab.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* WEBSITE CREATION */}
        {activeTab === "creation" && (
          <>
            <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <span className="font-Nunito text-xs font-bold uppercase tracking-widest text-accent">
                  Build from scratch
                </span>

                <h3 className="mt-2 font-Nunito text-2xl font-bold text-[#101638] md:text-3xl">
                  Website creation packages
                </h3>
              </div>

              <p className="max-w-sm font-Nunito text-sm leading-6 text-secondary">
                Suitable for landing pages, portfolio websites and
                business websites.
              </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid gap-5 md:grid-cols-3">
              {packages.map((plan) => (
                <article
                  key={plan.slug}
                  className={`relative flex flex-col rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    plan.recommended
                      ? "border-accent bg-accent-light shadow-[0_10px_40px_rgba(97,56,221,0.12)]"
                      : "border-[#e9eaf0] bg-white hover:border-accent/30"
                  }`}
                >
                  {plan.recommended && (
                    <span className="absolute -top-3 right-5 rounded-full bg-accent px-4 py-1.5 font-Nunito text-[10px] font-bold uppercase tracking-wider text-white">
                      Most popular
                    </span>
                  )}

                  {/* Package Name */}
                  <div className="flex items-center justify-between">
                    <h4 className="font-Nunito text-xl font-bold text-[#101638]">
                      {plan.name}
                    </h4>

                    <span className="font-Nunito text-xs font-bold text-accent">
                      0{packages.indexOf(plan) + 1}
                    </span>
                  </div>

                  <p className="mt-3 min-h-12 font-Nunito text-sm leading-6 text-secondary">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mt-7">
                    <div className="flex items-start gap-1">
                      <span className="mt-2 font-Nunito text-xl font-bold text-[#101638]">
                        $
                      </span>

                      <span className="font-Nunito text-6xl font-bold leading-none tracking-[-0.06em] text-[#101638]">
                        {plan.price}
                      </span>
                    </div>

                    <p className="mt-2 font-Nunito text-xs text-secondary">
                      One-time payment
                    </p>
                  </div>

                  {/* Delivery and Revisions */}
                  <div className="my-6 grid grid-cols-2 gap-3 rounded-xl bg-[#f5f4fa] p-4">
                    <div className="flex items-start gap-2">
                      <Clock3 size={16} className="mt-0.5 shrink-0 text-accent" />

                      <div>
                        <p className="font-Nunito text-[10px] text-secondary">
                          Delivery
                        </p>
                        <p className="mt-1 font-Nunito text-xs font-bold text-[#101638]">
                          {plan.delivery}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <MessageSquare size={16} className="mt-0.5 shrink-0 text-accent" />

                      <div>
                        <p className="font-Nunito text-[10px] text-secondary">
                          Revisions
                        </p>
                        <p className="mt-1 font-Nunito text-xs font-bold text-[#101638]">
                          {plan.revisions}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex-1">
                    <p className="mb-4 font-Nunito text-[11px] font-bold uppercase tracking-widest text-[#101638]">
                      What's included
                    </p>

                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 font-Nunito text-sm text-secondary"
                        >
                          <Check
                            size={17}
                            className="mt-0.5 shrink-0 text-accent"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 space-y-4">
                    <Link
                      to={`/contact?service=creation&package=${plan.slug}`}
                      className={`group flex w-full items-center justify-between rounded-xl px-5 py-4 font-Nunito text-sm font-bold transition-all duration-300 ${
                        plan.recommended
                          ? "bg-accent text-white hover:bg-dark"
                          : "bg-dark text-white hover:bg-accent"
                      }`}
                    >
                      Choose {plan.name}

                      <ArrowRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPackage(
                          selectedPackage?.slug === plan.slug
                            ? null
                            : plan
                        )
                      }
                      aria-expanded={selectedPackage?.slug === plan.slug}
                      aria-controls="package-details"
                      className="mx-auto flex items-center gap-2 font-Nunito text-sm font-semibold text-secondary transition-colors hover:text-accent"
                    >
                      {selectedPackage?.slug === plan.slug
                        ? "Hide details"
                        : "View package details"}

                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Expandable Package Details */}
            {selectedPackage && (
              <div
                id="package-details"
                className="mt-6 rounded-3xl border border-accent/20 bg-[#faf9ff] p-6 md:p-9"
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <span className="font-Nunito text-xs font-bold uppercase tracking-widest text-accent">
                      Package details
                    </span>

                    <h3 className="mt-2 font-Nunito text-2xl font-bold text-[#101638]">
                      {selectedPackage.name} package
                    </h3>

                    <p className="mt-2 font-Nunito text-sm text-secondary">
                      {selectedPackage.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Close package details"
                    onClick={() => setSelectedPackage(null)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/20 text-accent hover:bg-accent hover:text-white"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl bg-white p-5">
                    <Layers size={23} className="text-accent" />

                    <p className="mt-4 font-Nunito text-xs text-secondary">
                      Website size
                    </p>

                    <p className="mt-1 font-Nunito text-base font-bold text-[#101638]">
                      {selectedPackage.pages}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white p-5">
                    <Clock3 size={23} className="text-accent" />

                    <p className="mt-4 font-Nunito text-xs text-secondary">
                      Estimated delivery
                    </p>

                    <p className="mt-1 font-Nunito text-base font-bold text-[#101638]">
                      {selectedPackage.delivery}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white p-5">
                    <MessageSquare size={23} className="text-accent" />

                    <p className="mt-4 font-Nunito text-xs text-secondary">
                      Included revisions
                    </p>

                    <p className="mt-1 font-Nunito text-base font-bold text-[#101638]">
                      {selectedPackage.revisions}
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-Nunito text-xs leading-6 text-secondary">
                  Delivery starts after all required content and
                  materials have been received. Additional requirements
                  outside the selected package can be discussed separately.
                </p>
              </div>
            )}
                        {/* Compare Packages */}
            <div className="mt-7 flex justify-center">
              <Link
                to="/compare-packages"
                className="group inline-flex items-center gap-3 rounded-full border border-dark bg-white px-7 py-4 font-Nunito text-sm font-bold text-dark transition-all duration-300 hover:border-accent hover:text-accent"
              >
                Compare all packages

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </>
        )}

        {/* WEBSITE REDESIGN */}
        {activeTab === "redesign" && (
          <div className="grid gap-8 rounded-3xl  border border-dark/20 p-7 md:grid-cols-2 md:p-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-Nunito text-xs font-bold text-dark/80">
                <RefreshCw size={15} />
                Website improvement
              </span>

              <h3 className="mt-6 font-Nunito text-3xl font-bold leading-tight text-dark md:text-4xl">
                Your website deserves
                <span className="block text-accent">
                  a better experience.
                </span>
              </h3>

              <p className="mt-5 max-w-md font-Nunito text-sm leading-7 text-dark/65">
                Give your existing website a fresh visual identity,
                improved layouts and a better experience across devices.
              </p>

              <div className="mt-8">
                <p className="font-Nunito text-3xl font-bold text-dark">
                  Custom quote
                </p>

                <p className="mt-2 font-Nunito text-sm text-dark/50">
                  Pricing depends on your existing website and the
                  improvements required.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="mb-5 font-Nunito text-xs font-bold uppercase tracking-widest text-dark/60">
                What can be improved
              </p>

              <ul className="space-y-4">
                {[
                  "Modern visual redesign",
                  "Layout and usability improvements",
                  "Mobile responsiveness",
                  "Content and section updates",
                  "Navigation improvements",
                  "Website maintenance based on project needs",
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 font-Nunito text-sm text-dark/80"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/30 text-accent">
                      <Check size={14} />
                    </span>

                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact?service=redesign"
                className="group mt-8 flex items-center justify-between rounded-xl bg-accent px-5 py-4 font-Nunito text-sm font-bold text-white transition-colors hover:bg-white hover:text-accent"
              >
                Request a redesign quote

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        )}

        {/* Bottom Note */}
        <div className="mt-5 flex flex-col items-center justify-center gap-3 text-center">
          <p className="font-Nunito text-sm text-secondary">
            Not sure which option fits your project?
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 font-Nunito text-sm font-bold text-accent hover:text-[#101638]"
          >
            Let's discuss your website
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Pricing;