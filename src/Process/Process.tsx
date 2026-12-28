
import { useState } from "react";
import SEO from "../Elements/SEO";

const processSteps = [
  {
    number: "01",
    title: "Share the idea",
    subtitle: "Every great website starts with an idea.",
    description:
      "Tell me about your business, your goals and the website you have in mind. I'll take the time to understand your vision, your target audience and the features you need before defining the project direction.",
    deliverables: [
      "Understanding your project and objectives",
      "Identifying your target audience",
      "Defining the required pages and features",
    ],
    checkpoint:
      "We agree on the project requirements, scope and direction before development begins.",
  },
  {
    number: "02",
    title: "Develop the website",
    subtitle: "Turning the idea into reality.",
    description:
      "Once the project details are clear, we start building your website. we create the pages, implement the design, develop the required functionality and make sure everything works across desktop, tablet and mobile devices.",
    deliverables: [
      "Website pages and responsive layouts",
      "Interactive elements and functionality",
      "Integration of requested features",
    ],
    checkpoint:
      "You review the website, share your feedback and approve the final version before launch.",
  },
  {
    number: "03",
    title: "Go live",
    subtitle: "Your website, ready for the world.",
    description:
      "Before publishing, we check the website to make sure its pages, links, forms and responsive layouts work correctly. Once everything is approved, we prepare the deployment and make your website accessible online.",
    deliverables: [
      "Final website testing and corrections",
      "Domain and hosting configuration",
      "Website deployment and launch",
    ],
    checkpoint:
      "You approve the final website before it goes live.",
  },
  {
    number: "04",
    title: "Get Support",
    subtitle: "Keeping your website up to date.",
    description:
      "Our work doesn't necessarily end when your website goes live. As your business grows, we can help with website updates, content changes, improvements and additional features to keep your online presence aligned with your needs.",
    deliverables: [
      "Content updates and website improvements",
      "Technical assistance when needed",
      "Additional features and future enhancements",
    ],
    checkpoint:
      "We identify the updates and improvements needed as your project evolves.",
  },
];

const Process = () => {
  const [activeStep, setActiveStep] = useState(3);

  const currentStep = processSteps[activeStep];

  return (
    <section className="lg:mb-15 overflow-hidden bg-white px-5 py-8 lg:px-20 lg:py-2 ">
<SEO
  title="Our Website Development Process"
  description="Discover how Approach takes your website from an initial idea to development, launch and ongoing support."
  path="/process"
/>
 <div className="grid gap-8 lg:grid-cols-[1.5fr_0.7fr] lg:items-start">
          <div>
            <span className="font-body text-xs font-bold uppercase tracking-[0.2em] text-accent">
              How it works
            </span>

            <h2 className="mt-4 font-Nunito text-4xl font-bold text-dark sm:text-5xl lg:text-6xl">
              One process.
              <span className="block lg:whitespace-nowrap font-Kalam font-semibold text-accent sm:inline sm:pl-3">
                Zero surprises.
              </span>
            </h2>
          </div>

          <p className="max-w-md font-Serif text-base leading-8 text-secondary lg:pt-8">
            Every project follows a clear process, with defined deliverables
            at each stage and your approval before moving forward.
          </p>

        </div>

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
       
        {/* PROCESS CONTENT */}
        <div className="mt-10 grid items-center justify-center gap-10 lg:mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">

          {/* LEFT: PROCESS TIMELINE */}
          <div className="relative">

            {/* TIMELINE TRACK */}
            <div className="absolute bottom-19 left-3 top-3 w-0.5 bg-accent-light">
              {/* ACTIVE TIMELINE LINE */}
              <div
                className="w-full bg-accent transition-all duration-500"
                style={{
                  height: `${(activeStep / (processSteps.length - 1)) * 100}%`,
                }}
              />
            </div>

            <div className="relative flex flex-col gap-5">

              {processSteps.map((step, index) => {
                const isActive = activeStep === index;
                const isCompleted = index < activeStep;

                return (
                  <button
                    key={step.number}
                    onClick={() => setActiveStep(index)}
                    aria-pressed={isActive}
                    className="group flex min-h-19 w-full items-start gap-5 text-left"
                  >

                    {/* TIMELINE DOT */}
                    <span
                      className={`relative cursor-pointer z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? "scale-110 border-accent bg-accent"
                          : isCompleted
                            ? "border-accent bg-accent-light"
                            : "border-accent-light bg-white group-hover:border-accent"
                      }`}
                    >
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </span>

                    {/* STEP TEXT */}
                    <div className="pb-1">
                      <span
                        className={`font-body text-[10px] font-semibold tracking-[0.15em] ${
                          isActive ? "text-accent" : "text-secondary"
                        }`}
                      >
                        {step.number}
                      </span>

                      <h3
                        className={`mt-1 font-Nunito cursor-pointer text-xl font-bold tracking-tight transition-colors duration-300 sm:text-2xl ${
                          isActive
                            ? "text-dark"
                            : "text-dark/55 group-hover:text-dark"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p className="mt-1 font-Serif text-sm leading-6 text-secondary">
                        {step.subtitle}
                      </p>
                    </div>

                  </button>
                );
              })}

            </div>
          </div>

          {/* RIGHT: INFORMATION CARD */}
          <div
            key={activeStep}
            className="process-card-animation relative min-h-105 overflow-hidden rounded-3xl border border-dark/10 bg-white p-6 shadow-[0_20px_55px_rgba(16,22,56,0.05)] sm:p-8 lg:p-7 xl:p-8"
          >
            {/* BACKGROUND NUMBER */}
            <span className="pointer-events-none absolute -right-2 -top-9 select-none font-Nunito text-[150px] font-bold leading-none text-dark/5 sm:text-[190px]">
              {currentStep.number}
            </span>

            <div className="relative z-10">
              {/* TITLE */}
              <h3 className="mt-4 font-Nunito text-3xl font-bold tracking-tight text-dark sm:text-4xl">
                {currentStep.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-4 max-w-2xl font-Serif text-sm leading-7 text-secondary sm:text-base">
                {currentStep.description}
              </p>

              {/* DELIVERABLES + PEOPLE */}
              <div className="mt-5">

                {/* DELIVERABLES */}
                <div>
                  <span className="font-body text-[10px] font-bold uppercase tracking-[0.17em] text-secondary">
                    Deliverables
                  </span>

                  <div className="mt-3 w-full grid lg:grid-cols-2 gap-x-8 gap-y-4">
                    {currentStep.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-accent" />

                        <p className="font-Nunito text-xs leading-6 text-dark sm:text-sm">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CHECKPOINT */}
              <div className="mt-3 pt-5">
                <p className="font-Serif text-xs leading-6 text-secondary sm:text-sm">
                  <span className="font-bold text-dark">
                    Checkpoint:
                  </span>{" "}
                  {currentStep.checkpoint}
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* CARD ANIMATION */}
      <style>{`
        @keyframes processFadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .process-card-animation {
          animation: processFadeIn 0.35s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .process-card-animation {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
};

export default Process;
