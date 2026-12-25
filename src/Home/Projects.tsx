
import {  ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useRef } from "react";

const projects = [
  {
    id: 1,
    title: "Photography website",
    status: "Completed",
    image: "/Photography_1.png",
    website: "https://shutterversion3.vercel.app/",
    statusColor: "bg-[#e8f7ed] text-[#25834a]",
  },
  {
    id: 2,
    title: "Zakariya Portfolio",
    status: "Completed",
    image: "/Portfolio_1 .png",
    website: "https://portfolio-delta-rosy-4ji39mff4t.vercel.app/",
    statusColor: "bg-[#e8f7ed] text-[#25834a]",
  },
  {
    id: 3,
    title: "Premium Lifestyle Concierge Landing Page",
    status: "Completed",
    image: "/landing-page_1.png",
    website: "https://lumi-re-priv-e-xn4b.vercel.app/",
    statusColor: "bg-[#e8f7ed] text-[#25834a]",
  },
];

const Projects = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scroll = (direction:"left" | "right") => {
    if(!scrollContainerRef.current)return;
    const isLargeScreen =window.innerWidth >=1024;
    const distance = isLargeScreen ? 500 : 400;
    scrollContainerRef.current.scrollBy({
      left:direction === "left" ? -distance : distance,
      behavior:"smooth",
    });
    };
  return (
    <section
      id="work"
      className="bg-white px-6 py-24 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-4 flex flex-col justify-between gap-6 lg:flex-row">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white px-4 py-2 font-Nunito text-xs font-semibold uppercase tracking-widest text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Our Work
            </span>

            <h2 className="max-w-2xl font-Nunito text-4xl font-bold leading-tight tracking-[-0.045em] lg:text-6xl">
              Ideas turned into
              <span className="text-accent font-Kalam"> digital experiences</span>.
            </h2>
          </div>

          <p className="max-w-md font-Nunito text-base font-semibold leading-7 lg:mt-30 text-secondary">
           Every project has a different goal. Explore our work across business websites, portfolios and landing pages.
          </p>
        </div>
        <div className="mb-4 flex items-center justify-end gap-3">
              <button
              onClick={()=>scroll("left")}
              aria-label="Scroll projects left"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#e9e9ee] bg-white text-[#101638] transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                <ChevronLeft size={22} />
              </button>
                <button
              onClick={()=>scroll("right")}
              aria-label="Scroll projects right"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#e9e9ee] bg-white text-[#101638] transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                <ChevronRight size={22} />
              </button>


          </div>
        {/* Project cards */}
        <div
        ref={scrollContainerRef}
         className="flex snap-x snap-mandatory overflow-x-auto gap-6 overflow-y-hidden scrollbar-hide ">
        
          {projects.map((project) => (
            <article
              key={project.id}  
              className="group w-[90%] min-w-full snap-start overflow-hidden rounded-[28px] border border-[#eeeae2] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[90%] sm:min-w-[90%] lg:w-[calc((100%-3rem)/3)] lg:min-w-[calc((100%-3rem)/3)] md:p-6"
            >
              {/* Project image */}
              <div className="relative h-46 overflow-hidden rounded-2xl bg-accent lg:h-58">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="h-full w-full object-contain object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Project information */}
              <div className="px-1 pt-6 md:px-2 md:pt-8">

                {/* Status */}
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-Nunito text-xs font-semibold ${project.statusColor}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {project.status}
                  </span>
                </div>

                {/* Project title */}
                <h3 className="mb-6 min-h-16 font-Nunito text-2xl font-bold leading-tight tracking-tight text-[#101638]">
                  {project.title}
                </h3>

                {/* Website button */}
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/button flex w-full items-center justify-between rounded-xl bg-accent px-5 py-4 font-Nunito text-sm font-bold text-white transition-all duration-300 hover:bg-accent/90"
                >
                  <span>View Live Website</span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-all duration-300 group-hover/button:rotate-45 group-hover/button:bg-white/20">
                    <ExternalLink size={16} />
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Explore all projects link */}
        <div className="mt-12 flex justify-center">
          <a
            href="/work"
            className="group inline-flex items-center gap-2 font-Kalam text-base font-bold underline underline-offset-8 hover:text-accent/80"
          >
            Explore all projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
