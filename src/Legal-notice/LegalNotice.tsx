
import { Link } from "react-router-dom";
import SEO from "../Elements/SEO";

const legalInformation = [
  {
    label: "SITE PUBLISHER",
    lines: [
      "Approach",
      "[Your full legal name or registered company name]",
      "[Legal status: individual / LTD / LLC]",
      "[Business registration number, if applicable]",
    ],
    note: "Replace these details with the legal identity of the person or company responsible for publishing the website.",
  },
  {
    label: "REGISTERED ADDRESS",
    lines: [
      "[Street and building number]",
      "[City, postal code]",
      "[Country]",
    ],
    note: "Enter the official business address. If you operate as an individual, check which address disclosure rules apply to your situation.",
  },
  {
    label: "CONTACT",
    lines: [
      "hello@approach.com",
      "[Professional phone number]",
    ],
    note: "Replace the phone number with your professional contact number. Use an email address that you actively monitor.",
  },
  {
    label: "HOSTING",
    lines: [
      "[Hosting provider name]",
      "[Hosting provider's registered address, if required]",
      "[Hosting provider website]",
    ],
    note: "Enter the actual company hosting your deployed website, not necessarily your domain registrar.",
  },
  {
    label: "DESIGN & DEVELOPMENT",
    lines: [
      "Approach",
      "[Your full legal name or registered company name]",
      "[Country of operation]",
    ],
    note: "Identify the person or legal entity responsible for designing and developing the website.",
  },
];

const LegalNotice = () => {
  return (
    <main className="min-h-screen bg-white px-4 py-12 text-dark sm:px-6 md:py-16">
      <SEO
  title="Legal Notice"
  description="Find legal information about Approach, the website publisher and intellectual property."
  path="/legal-notice"
/>
      <div className="mx-auto max-w-7xl">

        {/* Page heading */}
        <h1 className="mb-10 font-Nunito text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Legal Notice
        </h1>

        {/* Information cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {legalInformation.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-dark/15 bg-white p-7 sm:p-8"
            >
              <h2 className="mb-5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                {item.label}
              </h2>

              <div className="space-y-2">
                {item.lines.map((line, index) => (
                  <p
                    key={index}
                    className={`font-Serif text-base leading-7 ${
                      line.startsWith("[")
                        ? "text-secondary"
                        : "text-dark"
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Instructions for completing the information */}
              <p className="mt-5 border-t border-dark/10 pt-4 font-body text-xs leading-6 text-secondary">
                {item.note}
              </p>
            </div>
          ))}
        </div>

        {/* Intellectual property */}
        <section className="mt-16">
          <h2 className="mb-5 font-Nunito text-2xl font-bold sm:text-3xl">
            Intellectual Property
          </h2>

          <p className="font-Serif text-base leading-8 text-secondary">
            The Approach name, logo, website design, original text, graphics
            and other materials created for this website are protected by
            applicable intellectual property laws, where applicable.
            Reproduction, distribution or commercial use of these materials
            without prior authorization is not permitted.
          </p>

          <p className="mt-4 font-Serif text-base leading-8 text-secondary">
            Names, logos, images and materials belonging to clients or
            third parties remain the property of their respective owners
            and are used only with appropriate authorization.
          </p>
        </section>

        {/* Personal data */}
        <section className="mt-14">
          <h2 className="mb-5 font-Nunito text-2xl font-bold sm:text-3xl">
            Personal Data
          </h2>

          <p className="font-Serif text-base leading-8 text-secondary">
            Information about how Approach collects, uses and protects
            personal information is explained in our{" "}
            <Link
              to="/privacy-policy"
              className="font-semibold text-accent underline underline-offset-4 transition-colors hover:text-dark"
            >
              Privacy Policy
            </Link>.
          </p>
        </section>

      </div>
    </main>
  );
};

export default LegalNotice;