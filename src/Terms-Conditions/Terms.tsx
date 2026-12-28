import { Link } from "react-router-dom";
import SEO from "../Elements/SEO";

const Terms = () => {
  const sections = [
    {
      title: "1. Use of the Website",
      paragraphs: [
        "You may use the Approach website for lawful purposes only. You agree not to use the website in any way that could damage, disable, disrupt or interfere with its operation or prevent others from accessing or using it.",
        "You must not attempt to gain unauthorized access to the website, its systems or any connected services.",
      ],
    },
    {
      title: "2. Intellectual Property",
      paragraphs: [
        "Unless otherwise stated, the content published on this website, including text, graphics, logos, visual elements, layouts and original materials, belongs to Approach or is used with appropriate authorization.",
        "You may not reproduce, distribute, modify or commercially use our website content without prior written permission.",
        "Any client-provided materials, project content and third-party assets remain subject to the rights and licenses of their respective owners. Ownership and usage rights for website deliverables created for clients will be defined in the applicable project agreement.",
      ],
    },
    {
      title: "3. Projects and Services",
      paragraphs: [
        "The information presented on this website describes the services offered by Approach, including website design, web development, portfolio websites, landing pages and website redesigns.",
        "Submitting an enquiry or contacting us does not automatically create a contractual agreement. Each project is subject to a separate written proposal, quotation or agreement defining its scope, features, pricing, deadlines and delivery conditions.",
        "Any prices, packages or estimated delivery times displayed on the website are indicative and may vary depending on the specific requirements of a project. A project is considered confirmed only after the relevant terms have been agreed upon by both parties.",
      ],
    },
    {
      title: "4. Privacy",
      paragraphs: [
        "Your use of the Approach website is also governed by our Privacy Policy, which explains how we collect, use, store and protect personal information.",
      ],
      link: true,
    },
    {
      title: "5. External Links",
      paragraphs: [
        "Our website may contain links to third-party websites, platforms or services for your convenience.",
        "Approach does not control these external websites and is not responsible for their content, availability, security or privacy practices. Including a link does not imply our endorsement of the linked website or its services.",
      ],
    },
    {
      title: "6. Website Availability and Disclaimer",
      paragraphs: [
        "We make reasonable efforts to keep the Approach website accessible and its information accurate. However, we do not guarantee that the website will always be available, uninterrupted, secure or free from errors.",
        "The website and its content are provided for general informational purposes. To the extent permitted by applicable law, we make no warranties regarding the completeness, accuracy or suitability of the information presented.",
      ],
    },
    {
      title: "7. Limitation of Liability",
      paragraphs: [
        "To the extent permitted by applicable law, Approach shall not be liable for indirect, incidental, special or consequential damages arising from or related to the use of, or inability to use, this website.",
        "Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.",
      ],
    },
    {
      title: "8. Changes to These Terms",
      paragraphs: [
        "We reserve the right to update or modify these Terms of Use when necessary to reflect changes to our website, services or applicable legal requirements.",
        "Updated versions will be published on this page with a revised Last Updated date. Your continued use of the website after the publication of changes constitutes acceptance of the updated terms, to the extent permitted by applicable law.",
      ],
    },
    {
      title: "9. Governing Law",
      paragraphs: [
        "These Terms are subject to the laws applicable to the legal entity operating Approach, without prejudice to any mandatory consumer protection provisions that may apply in your country of residence.",
        "Any disputes relating to these Terms will be handled by the competent courts in accordance with applicable law.",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-white px-4 py-8 text-dark sm:px-6 md:py-6">
      <SEO
  title="Terms & Conditions"
  description="Read the terms and conditions governing the use of the Approach website and our services."
  path="/terms-&-conditions"
/>
      <div className="mx-auto max-w-4xl border border-dark bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16">

        {/* Header */}
        <header className="mb-12">
          <p className="mb-4 font-body text-xs tracking-wide text-secondary">
            Last updated: December 22, 2026
          </p>

          <h1 className="font-Nunito text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Terms of Use
          </h1>

          <p className="mt-5 max-w-3xl font-Serif text-base leading-7 text-secondary">
            These Terms of Use govern your access to and use of the
            Approach website and the services presented on it. By accessing
            or using this website, you agree to these terms. If you do not
            agree with them, please discontinue using the website.
          </p>
        </header>

        {/* Terms sections */}
        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 font-Nunito text-xl font-bold sm:text-2xl">
                {section.title}
              </h2>

              <div className="space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-Serif text-sm leading-7 text-secondary sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.link && (
                  <Link
                    to="/privacy-policy"
                    className="inline-block font-Nunito text-sm font-semibold text-accent underline underline-offset-4 transition-colors hover:text-dark sm:text-base"
                  >
                    Read our Privacy Policy
                  </Link>
                )}
              </div>
            </section>
          ))}

          {/* Contact */}
          <section>
            <h2 className="mb-4 font-Nunito text-xl font-bold sm:text-2xl">
              10. Contact
            </h2>

            <p className="font-Serif text-sm leading-7 text-secondary sm:text-base">
              If you have any questions about these Terms of Use or
              require further information about our services, you can
              contact us at:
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

export default Terms;
