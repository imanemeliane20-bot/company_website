
import {
  ClipboardList,
  MessageCircle,
  Palette,
  Code2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Share your idea",
    description:
      "Tell us about your business, goals and what you want your website to achieve.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Develop the website",
    description:
      "We turn the approved design into a responsive, functional website.",
    icon: Code2,
  },
    {
    number: "03",
    title: "Go live",
    description:
      "After testing and approval, your website is ready to launch.",
    icon: MessageCircle,
  },
  {
    number: "04",
    title: "Get Support",
    description:
      " As your business grows we help with website additional features ",
    icon: MessageCircle,
  },
];

const Process = () => {
  return (
    <section
      id="process"
      className="overflow-hidden bg-[#F5F5F5] px-5 py-20 md:px-10 lg:px-16 lg:py-14"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white px-4 py-2 font-Nunito text-xs font-semibold text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" />
            How it works
          </span>

          <h2 className="font-Nunito text-2xl whitespace-nowrap font-bold leading-tight tracking-tighter text-dark lg:text-5xl">
            A simple process
            <span className="font-semibold ml-3 font-Kalam text-accent">
               step by step.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg font-Nunito text-sm leading-7 text-secondary md:text-base">
            No complicated process. Just four clear steps to turn
            your idea into a finished website.
          </p>

          <a
            href="/process"
            className="mt-6 inline-flex items-center gap-3 rounded-xl bg-accent px-6 py-3.5 font-Nunito text-sm font-bold text-white shadow-lg shadow-accent/15 transition-all duration-300 hover:-translate-y-2 hover:bg-accent/95"
          >
           more details
          </a>
        </div>
        {/* Desktop curved timeline */}
        <div className="relative mx-auto hidden h-70 lg:block">

          {/* Curved connecting path */}
          <svg
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            fill="none"
          >
            <path
              d="M 0 270 C 130 270, 170 350, 300 270 S 420 65, 600 100 S 750 350, 900 270 S 1060 75, 1200 120"
              stroke="#f8cc1b"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.65"
            />
          </svg>

          {/* Step 01 */}
          <article className="absolute left-[0%] top-[7%] w-[30%] pr-5">
            <span className="absolute select-none -right-1 -top-20 z-0 font-Nunito text-[110px] font-bold leading-none tracking-tighter text-dark/8">
              01
            </span>

            <div className="relative z-10">
              <h3 className="max-w-57 font-Nunito text-xl font-bold leading-tight text-dark xl:text-2xl">
                {steps[0].title}
              </h3>

              <p className="mt-3 max-w-62 font-Nunito text-sm leading-6 text-secondary">
                {steps[0].description}
              </p>
            </div>
          </article>

          {/* Step 01 marker */}
          <div className="absolute left-[12.5%] top-[64.3%] z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-[#eeeaf7] bg-white text-accent shadow-[0_10px_30px_rgba(16,22,56,0.10)] transition-all duration-300 hover:-translate-y-5">
            <ClipboardList size={27} strokeWidth={1.7} />
          </div>

          {/* Step 02 */}
          <article className="absolute left-[30%] top-[60%] w-[25%] px-5">
            <span className="absolute select-none -right-1 -top-20 z-0 font-Nunito text-[110px] font-bold leading-none tracking-tighter text-dark/8">
              02
            </span>

            <div className="relative z-10">
              <h3 className="max-w-60 font-Nunito text-xl font-bold leading-tight text-dark xl:text-2xl">
                {steps[1].title}
              </h3>

              <p className="mt-3 max-w-63 font-Nunito text-sm leading-6 text-secondary">
                {steps[1].description}
              </p>
            </div>
          </article>

          {/* Step 02 marker */}
          <div className="absolute left-[37.5%] top-[23.8%] z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-[#eeeaf7] bg-white text-accent shadow-[0_10px_30px_rgba(16,22,56,0.10)] transition-all duration-300 hover:-translate-y-5">
            <Palette size={27} strokeWidth={1.7} />
          </div>

          {/* Step 03 */}
          <article className="absolute left-[59%] top-[5%] w-[25%] px-5">
            <span className="absolute select-none -right-1 -top-25 z-0 font-Nunito text-[110px] font-bold leading-none tracking-tighter text-dark/8">
              03
            </span>

            <div className="relative z-10">
              <h3 className="max-w-60 font-Nunito text-xl font-bold leading-tight text-dark xl:text-2xl">
                {steps[2].title}
              </h3>

              <p className="mt-3 max-w-62 font-Nunito text-sm leading-6 text-secondary">
                {steps[2].description}
              </p>
            </div>
          </article>

          {/* Step 03 marker */}
          <div className="absolute left-[62.5%] top-[64.3%] z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-[#eeeaf7] bg-white text-accent shadow-[0_10px_30px_rgba(16,22,56,0.10)] transition-all duration-300 hover:-translate-y-5">
            <Code2 size={27} strokeWidth={1.7} />
          </div>

          {/* Step 04 */}
          <article className="absolute left-[80%] top-[60%] w-[25%] pl-5">
            <span className="absolute select-none -right-1 -top-20 z-0 font-Nunito text-[110px] font-bold leading-none tracking-tighter text-dark/8">
              04
            </span>

            <div className="relative z-10">
              <h3 className="max-w-60 font-Nunito text-xl font-bold leading-tight text-dark xl:text-2xl">
                {steps[3].title}
              </h3>

              <p className="mt-3 max-w-62 font-Nunito text-sm leading-6 text-secondary">
                {steps[3].description}
              </p>
            </div>
          </article>

          {/* Step 04 marker */}
          <div className="absolute left-[87.5%] top-[28.6%] z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-[#eeeaf7] bg-white text-accent shadow-[0_10px_30px_rgba(16,22,56,0.10)] transition-all duration-300 hover:-translate-y-5">
            <MessageCircle size={27} strokeWidth={1.7} />
          </div>
        </div>

        {/* Mobile and tablet timeline */}
        <div className="relative space-y-8 lg:hidden">
          {/* Vertical line */}
          <div className="absolute bottom-8 left-7 top-8 w-px bg-accent/25" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative flex gap-5"
              >
                {/* Icon */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#eeeaf7] bg-white text-accent shadow-sm">
                  <Icon size={23} strokeWidth={1} />
                </div>

                {/* Content */}
                <div className="flex-1 rounded-2xl border border-[#e9eaf0] bg-white p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="font-Nunito select-none text-xs font-bold tracking-widest text-[#f8cc1b]">
                      STEP {step.number}
                    </span>
                  </div>

                  <h3 className="font-Nunito text-lg font-bold text-dark">
                    {step.title}
                  </h3>

                  <p className="mt-2 font-Nunito text-sm leading-6 text-secondary">
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Process;