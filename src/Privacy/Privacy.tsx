import SEO from "../Elements/SEO";

const Privacy = () => {
  const sections = [
    {
      title: "1. Information We Collect",
      paragraphs: [
        "When you interact with Approach, we may collect information that you voluntarily provide through our website or when contacting us about a project.",
      ],
      bullets: [
        <>
          <strong>Information you provide to us:</strong> Your name, email
          address, phone number (if provided), business details and information
          about your project when you submit a contact form or communicate with
          us.
        </>,
        <>
          <strong>Automatically collected information:</strong> Technical
          information such as your IP address, browser type, device information
          and pages visited, where applicable.
        </>,
        <>
          <strong>Information from third parties:</strong> If you contact us
          through platforms such as LinkedIn or other social networks, we may
          receive the information you choose to share with us through those
          platforms.
        </>,
      ],
    },
    {
      title: "2. How We Use Your Information",
      paragraphs: [
        "We use the information we collect for legitimate business and communication purposes, including:",
      ],
      bullets: [
        "To respond to your questions and project enquiries.",
        "To prepare proposals, quotations and project estimates.",
        "To communicate with you throughout the development process.",
        "To provide, maintain and improve our website and services.",
        "To understand website usage and improve the user experience.",
        "To protect our website and comply with applicable legal obligations.",
      ],
    },
    {
      title: "3. Legal Basis for Processing",
      paragraphs: [
        "Depending on your location and the applicable privacy laws, we process your personal information on one or more of the following legal bases:",
      ],
      bullets: [
        "Your consent, when you have voluntarily agreed to a specific use of your information.",
        "Taking steps at your request before entering into a contract, or performing a contract with you.",
        "Our legitimate business interests, provided these do not override your rights and freedoms.",
        "Compliance with legal obligations that apply to us.",
      ],
    },
    {
      title: "4. Sharing Your Information",
      paragraphs: [
        "We do not sell your personal information. We may share it only when necessary for the purposes described in this policy, including with:",
      ],
      bullets: [
        <>
          <strong>Service providers:</strong> Third-party providers that help us
          operate our website and business, such as hosting, email, analytics
          and communication services.
        </>,
        <>
          <strong>Legal authorities:</strong> When disclosure is required by
          applicable law, a valid legal request or a court order.
        </>,
        <>
          <strong>Business transfers:</strong> If Approach is involved in a
          merger, acquisition or business restructuring, subject to appropriate
          confidentiality safeguards.
        </>,
      ],
    },
    {
      title: "5. Cookies and Analytics",
      paragraphs: [
        "Our website may use cookies and similar technologies to support its functionality, remember preferences and understand how visitors use the website.",
        "Where applicable, you can manage or disable cookies through your browser settings. Disabling certain cookies may affect some website features.",
      ],
    },
    {
      title: "6. Data Retention",
      paragraphs: [
        "We retain personal information only for as long as necessary to fulfil the purposes described in this policy, including responding to enquiries, managing projects and meeting applicable legal or accounting obligations.",
        "When information is no longer required, we take reasonable steps to delete it or make it anonymous, where appropriate.",
      ],
    },
    {
      title: "7. International Data Transfers",
      paragraphs: [
        "Some of the third-party services we use may process or store information in countries other than your own. When personal information is transferred internationally, we take appropriate steps to ensure that the transfer is handled in accordance with applicable data protection requirements.",
      ],
    },
    {
      title: "8. Your Privacy Rights",
      paragraphs: [
        "Depending on your location and the privacy laws that apply to you, you may have the right to:",
      ],
      bullets: [
        "Request access to the personal information we hold about you.",
        "Ask us to correct inaccurate or incomplete information.",
        "Request the deletion of your personal information.",
        "Object to or request restrictions on certain processing activities.",
        "Withdraw your consent where processing is based on consent.",
        "Submit a complaint to the relevant data protection authority.",
      ],
      footer:
        "To exercise any of these rights, you can contact us using the details provided in the Contact section below.",
    },
    {
      title: "9. Data Security",
      paragraphs: [
        "We take reasonable technical and organizational measures to protect personal information against unauthorized access, loss, misuse, alteration or disclosure.",
        "However, no method of transmission or storage over the internet can be guaranteed to be completely secure.",
      ],
    },
    {
      title: "10. Children's Privacy",
      paragraphs: [
        "Our website and services are intended for businesses, professionals and individuals seeking web design and development services. We do not knowingly collect personal information from children. If we become aware that we have collected such information without appropriate authorization, we will take reasonable steps to delete it.",
      ],
    },
    {
      title: "11. Changes to This Privacy Policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time to reflect changes in our services, website practices or applicable legal requirements.",
        "Any updates will be published on this page with a revised Last Updated date. We encourage you to review this page periodically.",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-white px-4 py-8 text-dark lg:px-16 md:py-6">
      <SEO
  title="Privacy Policy"
  description="Learn how Approach collects, uses, stores and protects your personal information when you visit our website."
  path="/privacy-policy"
/>
      <div className="mx-auto max-w-4xl border border-dark bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-20 lg:py-16">

        {/* Header */}
        <header className="mb-12">
          <p className="mb-4 font-body text-xs tracking-wide text-dark/90">
            Last updated: December 22, 2026
          </p>

          <h1 className="font-Nunito text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-3xl font-Serif text-base leading-7 text-secondary">
            At Approach, we respect your privacy and are committed to
            protecting your personal information. This Privacy Policy
            explains what information we collect, how we use it, when we
            share it and the choices available to you when using our
            website or contacting us about our services.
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
              12. Contact
            </h2>

            <p className="font-Serif text-sm leading-7 text-secondary sm:text-base">
              If you have questions about this Privacy Policy, how we
              handle your personal information or wish to exercise your
              privacy rights, you can contact us at:
            </p>

            <a
              href="mailto:hello@approach.com"
              className="mt-3 inline-block font-Nunito text-sm font-semibold text-accent transition-colors hover:underline sm:text-base"
            >
              hello@approach.com
            </a>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Privacy;