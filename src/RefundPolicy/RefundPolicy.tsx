
import { Link } from "react-router-dom";
import SEO from "../Elements/SEO";

const RefundPolicy = () => {
  const sections = [
    {
      title: "1. General Refund Conditions",
      paragraphs: [
        "At Approach, we aim to provide website design and development services that meet the requirements agreed upon with each client.",
        "We understand that circumstances can change during a project. Refund requests are therefore reviewed individually, taking into account the project stage, the work already completed, the agreed scope and any applicable legal requirements.",
        "Submitting a refund request does not automatically guarantee approval. However, nothing in this policy limits any mandatory consumer rights or legal remedies available to the client.",
      ],
    },
    {
      title: "2. When Does a Project Start?",
      paragraphs: [
        "A project is considered ready to begin when the client has provided all the necessary content, information, materials and approvals required to start the agreed work.",
        "Depending on the project, this may include text, images, branding assets, website references, technical requirements and other requested materials.",
        "If the required information has not been provided, the project may remain pending. Delivery estimates will be adjusted accordingly.",
      ],
    },
    {
      title: "3. Refund Eligibility",
      paragraphs: [
        "Refund eligibility depends on the stage reached by the project and the circumstances surrounding the request.",
      ],
      bullets: [
        <>
          <strong>Before work begins:</strong> If a client requests cancellation
          before the required project materials have been received and work has
          started, the refund request will be reviewed according to the
          applicable agreement and any work or costs already incurred.
        </>,
        <>
          <strong>During development:</strong> If work has already started,
          the value of completed work and any costs incurred may be considered
          when determining the amount of any potential refund.
        </>,
        <>
          <strong>After design approval:</strong> Approval of a design or
          project milestone confirms acceptance of that stage. Any subsequent
          refund request will take this approval and the work completed into
          account.
        </>,
        <>
          <strong>After final delivery:</strong> Once the agreed website,
          files or other deliverables have been provided, refund requests
          will be evaluated based on the project agreement and applicable
          legal rights. Issues involving defects or failure to meet agreed
          requirements will be assessed separately.
        </>,
      ],
    },
    {
      title: "4. Revisions and Project Changes",
      paragraphs: [
        "Each package includes a defined number of revisions or revision conditions, as described on the Pricing page and in the agreed project scope.",
        "Included revisions are intended to address changes and adjustments to the agreed design or functionality. Requests that introduce new pages, major features, additional integrations or requirements outside the original scope may require a separate quotation.",
        "Using the included revisions does not automatically make a project refundable or non-refundable. Refund requests are assessed according to the actual work completed and the applicable agreement.",
      ],
    },
    {
      title: "5. Non-Refundable Work and Costs",
      paragraphs: [
        "Where permitted by applicable law, amounts corresponding to work already completed, services already delivered and non-recoverable third-party costs may be excluded from a refund.",
      ],
      bullets: [
        "Completed design and development work.",
        "Approved project milestones and deliverables.",
        "Third-party services, licenses or purchases made specifically for the project where the costs cannot be recovered.",
        "Additional work or features requested and approved by the client.",
      ],
      footer:
        "These conditions do not remove any mandatory refund rights or remedies that may apply under consumer protection laws.",
    },
    {
      title: "6. Client Delays and Inactivity",
      paragraphs: [
        "Clients are responsible for providing the content, information, feedback and approvals necessary for their projects.",
        "If a client becomes unresponsive or delays providing required materials, the project timeline may be paused or extended.",
        "Approach will make reasonable efforts to contact the client before taking further action. If the project remains inactive for an extended period, we may discuss revised deadlines or project closure.",
        "Any refund request arising from an inactive or delayed project will be reviewed individually, taking into account the work completed and the circumstances of the delay.",
      ],
    },
    {
      title: "7. Special Offers and Discounted Packages",
      paragraphs: [
        "Special offers, promotional prices and discounted packages may have specific conditions communicated before the purchase is confirmed.",
        "A discounted price alone does not automatically remove a client's rights to request a refund or exercise any mandatory legal rights.",
      ],
    },
    {
      title: "8. Service Delivery and Project Issues",
      paragraphs: [
        "The delivery method depends on the selected package and the agreement made before the project begins. Deliverables may include a deployed website, website source files or other agreed materials.",
        "If a delivered website does not meet the agreed project requirements, the client should contact Approach with a clear description of the issue so that it can be reviewed.",
        "Where appropriate, we may offer corrections, adjustments or another suitable resolution in accordance with the project agreement and applicable law.",
      ],
    },
    {
      title: "9. Refund Requests and Processing",
      paragraphs: [
        "To request a refund, clients should contact us using the email address provided below and include the following information:",
      ],
      bullets: [
        "Full name and contact email address.",
        "Project name or payment reference.",
        "A clear explanation of the reason for the request.",
        "Any relevant supporting information or communication.",
      ],
      footer:
        "We will review the request and communicate our decision or request additional information when necessary. If a refund is approved, it will generally be processed through the original payment method where possible. Processing times may depend on the payment provider or financial institution.",
    },
    {
      title: "10. Changes to This Refund Policy",
      paragraphs: [
        "Approach may update this Refund Policy when necessary to reflect changes in its services, business practices or applicable legal requirements.",
        "The latest version will be published on this page with an updated Last Updated date. Changes will not remove mandatory rights that apply to existing transactions.",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-white px-4 py-12 text-dark sm:px-6 md:py-16">

      <SEO
  title="Refund Policy"
  description="Understand the conditions, eligibility and procedures for requesting a refund from Approach."
  path="/refund-policy"
/>
      <div className="mx-auto max-w-5xl border border-dark bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16">

        {/* Header */}
        <header className="mb-12">
          <p className="mb-4 font-body text-xs tracking-wide text-secondary">
            Last updated: December 23, 2026
          </p>

          <h1 className="font-Nunito text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Refund Policy
          </h1>

          <p className="mt-5 max-w-3xl font-Serif text-base leading-7 text-secondary">
            This Refund Policy explains how refund requests are handled
            for website design and development services provided by
            Approach. It describes the conditions that may affect
            refund eligibility throughout the different stages of a
            project.
          </p>
        </header>

        {/* Policy sections */}
        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 font-Nunito text-xl font-bold sm:text-2xl">
                {section.title}
              </h2>

              <div className="space-y-4">
                {section.paragraphs?.map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-Serif text-sm leading-7 text-secondary sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="list-disc space-y-3 pl-6 font-Serif text-sm leading-7 text-secondary sm:text-base">
                    {section.bullets.map((bullet, index) => (
                      <li key={index}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.footer && (
                  <p className="pt-2 font-Serif text-sm leading-7 text-secondary sm:text-base">
                    {section.footer}
                  </p>
                )}
              </div>
            </section>
          ))}

          {/* Contact */}
          <section>
            <h2 className="mb-4 font-Nunito text-xl font-bold sm:text-2xl">
              11. Contact
            </h2>

            <p className="font-Serif text-sm leading-7 text-secondary sm:text-base">
              If you have questions about this Refund Policy or would
              like to submit a refund request, please contact us at:
            </p>

            <a
              href="mailto:hello@approach.com"
              className="mt-3 inline-block font-Nunito text-sm font-semibold text-accent transition-colors hover:underline sm:text-base"
            >
              hello@approach.com
            </a>

            <p className="mt-5 font-Serif text-sm leading-7 text-secondary sm:text-base">
              You can also review our{" "}
              <Link
                to="/terms-&-conditions"
                className="font-semibold text-accent underline underline-offset-4 hover:text-dark"
              >
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link
                to="/privacy-policy"
                className="font-semibold text-accent underline underline-offset-4 hover:text-dark"
              >
                Privacy Policy
              </Link>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default RefundPolicy;
