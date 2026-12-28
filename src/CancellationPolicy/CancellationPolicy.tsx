
import { Link } from "react-router-dom";
import SEO from "../Elements/SEO";

const CancellationPolicy = () => {
  const sections = [
    {
      title: "1. General Cancellation Conditions",
      paragraphs: [
        "At Approach, we understand that project requirements and circumstances can change. Clients may request to cancel a website design or development project by contacting us in writing.",
        "Cancellation requests will be reviewed according to the project agreement, the stage of development, the work already completed and any applicable legal requirements.",
        "This policy explains how project cancellations are handled. For information about eligibility for refunds and how refund amounts are evaluated, please refer to our Refund Policy.",
      ],
    },
    {
      title: "2. Cancellation Before Project Commencement",
      paragraphs: [
        "A project is considered ready to commence when the client has provided the required content, information, materials and approvals necessary for development to begin.",
        "If a client requests cancellation before providing all required materials and before work has started, the request will be reviewed according to the applicable project agreement and any costs already incurred.",
        "Any refund resulting from an approved cancellation will be handled in accordance with our Refund Policy and applicable law.",
      ],
    },
    {
      title: "3. Cancellation During Design and Development",
      paragraphs: [
        "Clients may request cancellation after design or development work has started. In such cases, Approach will review the progress of the project and identify the work completed up to the cancellation date.",
        "The value of completed work, approved milestones, additional services and non-recoverable third-party costs may be considered when determining any outstanding payment or potential refund.",
        "Where appropriate, Approach will communicate the status of the project and any remaining obligations before closing the project.",
      ],
    },
    {
      title: "4. Cancellation After Design Approval",
      paragraphs: [
        "When a client approves an initial design, layout or other project milestone, that approval confirms acceptance of the relevant stage of work.",
        "If the client subsequently requests cancellation, the approved work and any development or additional work already completed will be taken into account.",
        "Design approval does not remove any mandatory legal rights the client may have under applicable consumer protection laws.",
      ],
    },
    {
      title: "5. Cancellation After Final Delivery",
      paragraphs: [
        "Once the agreed website, source files or other deliverables have been provided, the project is generally considered completed in accordance with the agreed scope.",
        "If a client identifies a defect, technical issue or failure to meet an agreed requirement after delivery, they should contact Approach with a description of the issue so that it can be reviewed.",
        "Requests involving defects, incomplete delivery or services that do not meet the agreed requirements will be assessed separately in accordance with the project agreement and applicable law.",
      ],
    },
    {
      title: "6. Client Inactivity and Project Delays",
      paragraphs: [
        "Clients are responsible for providing the content, information, feedback and approvals required to complete their projects.",
        "If a client becomes unresponsive or fails to provide the necessary materials, the project timeline may be paused or extended.",
        "Approach will make reasonable efforts to contact the client and obtain the information needed to continue the project.",
        "If a project remains inactive for an extended period, Approach may contact the client to discuss a revised timeline, temporary suspension or project closure. Any financial consequences will be assessed according to the applicable agreement and Refund Policy.",
      ],
    },
    {
      title: "7. Additional Work and Revisions",
      paragraphs: [
        "Each package includes revisions according to the conditions described on our Pricing page and in the agreed project scope.",
        "If a client requests cancellation while revisions or additional work are being performed, the work completed up to that point may be considered when reviewing the cancellation request.",
        "Requests for additional pages, major functionality changes, new integrations or other work outside the original scope may require a separate quotation and approval before proceeding.",
      ],
    },
    {
      title: "8. Payments and Refunds",
      paragraphs: [
        "Cancelling a project and receiving a refund are two separate matters. Submitting a cancellation request does not automatically mean that a full or partial refund will be issued.",
        "Any refund, outstanding payment or other financial adjustment will be evaluated according to the project stage, work completed, agreed payment terms and applicable legal requirements.",
        "For detailed information about refund eligibility, conditions and processing, please consult our Refund Policy.",
      ],
      link: true,
    },
    {
      title: "9. How to Request a Cancellation",
      paragraphs: [
        "To request cancellation of a project, clients should contact Approach using the email address provided below.",
        "To help us process the request, please include:",
      ],
      bullets: [
        "Your full name and contact email address.",
        "The project name or payment reference.",
        "A clear statement that you wish to cancel the project.",
        "The reason for the cancellation, where applicable.",
        "Any relevant project information or supporting communication.",
      ],
      footer:
        "We will review the request and contact you if additional information is required. We will also communicate any relevant next steps concerning the project and its outstanding obligations.",
    },
    {
      title: "10. Changes to This Cancellation Policy",
      paragraphs: [
        "Approach may update this Cancellation Policy when necessary to reflect changes in its services, business practices or applicable legal requirements.",
        "The latest version will be published on this page with an updated Last Updated date. Any changes will not remove mandatory rights that apply to existing agreements or transactions.",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-white px-4 py-12 text-dark sm:px-6 md:py-16">
      <SEO
  title="Cancellation Policy"
  description="Learn how to request a project cancellation and understand the applicable cancellation conditions."
  path="/cancellation-policy"
/>
      <div className="mx-auto max-w-5xl border border-dark bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16">

        {/* Header */}
        <header className="mb-12">
          <p className="mb-4 font-body text-xs tracking-wide text-secondary">
            Last updated: December 23, 2026
          </p>

          <h1 className="font-Nunito text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Cancellation Policy
          </h1>

          <p className="mt-5 max-w-3xl font-Serif text-base leading-7 text-secondary">
            This Cancellation Policy explains how clients can request
            to cancel a website design or development project with
            Approach, what happens to ongoing work and what obligations
            may remain after cancellation.
          </p>

          <div className="mt-6 border-l-2 border-accent bg-[#f8f7fc] p-5">
            <p className="font-Nunito text-sm font-bold text-dark">
              Cancellation Policy vs. Refund Policy
            </p>

            <p className="mt-3 font-Serif text-sm leading-7 text-secondary">
              The Cancellation Policy explains how a client can stop
              a project, what happens to work already in progress and
              what obligations may remain after cancellation.
            </p>

            <p className="mt-3 font-Serif text-sm leading-7 text-secondary">
              The Refund Policy explains when a client may receive
              money back and how refund requests are evaluated.
            </p>

            <Link
              to="/refund-policy"
              className="mt-4 inline-flex items-center gap-2 font-Nunito text-sm font-semibold text-accent underline underline-offset-4 transition-colors hover:text-dark"
            >
              Read our Refund Policy
            </Link>
          </div>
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

                {section.link && (
                  <Link
                    to="/refund-policy"
                    className="inline-block font-Nunito text-sm font-semibold text-accent underline underline-offset-4 transition-colors hover:text-dark"
                  >
                    View Refund Policy
                  </Link>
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
              If you have questions about this Cancellation Policy
              or would like to submit a project cancellation request,
              please contact us at:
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
                to="/refund-policy"
                className="font-semibold text-accent underline underline-offset-4 hover:text-dark"
              >
                Refund Policy
              </Link>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default CancellationPolicy;
