
import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Photography website",
    category: "multi-page website",
    status: "Completed",
    description:
      "A modern photography portfolio designed to showcase stunning visuals through elegant layouts, immersive galleries and a responsive design. Built to highlight the photographer's work, present their services and make it easy for potential clients to get in touch.",
    technologies: ["React", "TypeScript"],
    image: "/Photography_1 .png",
    website: "https://shutterversion3.vercel.app/",
    statusColor: "bg-[#e8f7ed] text-[#25834a]",
  },
  {
    id: 2,
    title: "Photography Portfolio",
    category: "Creative · Portfolio Website",
    status: "Completed",
    description:
      "A modern photography portfolio designed to showcase creative work through elegant layouts, immersive imagery and a responsive browsing experience.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/Photography_2 .png",
    website: "https://shutter-coral.vercel.app/",
    statusColor: "bg-[#e8f7ed] text-[#25834a]",
  },
   {
    id: 3,
    title: "Photography website",
    category: "multi-page website",
    status: "Completed",
    description:
      "A modern photography portfolio designed to showcase stunning visuals through elegant layouts, immersive galleries and a responsive design. Built to highlight the photographer's work, present their services and make it easy for potential clients to get in touch.",
    technologies: ["React", "TypeScript"],
    image: "/Photography_1 .png",
    website: "https://shutterversion3.vercel.app/",
    statusColor: "bg-[#e8f7ed] text-[#25834a]",
  },
   {
    id: 4,
    title: "Photography website",
    category: "multi-page website",
    status: "Completed",
    description:
      "A modern photography portfolio designed to showcase stunning visuals through elegant layouts, immersive galleries and a responsive design. Built to highlight the photographer's work, present their services and make it easy for potential clients to get in touch.",
    technologies: ["React", "TypeScript"],
    image: "/Photography_1 .png",
    website: "https://shutterversion3.vercel.app/",
    statusColor: "bg-[#e8f7ed] text-[#25834a]",
  },

];

const Projects = () => {
  return (
    <section
      id="work"
      className="bg-white px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white px-4 py-2 font-Nunito text-xs font-semibold uppercase tracking-widest text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Our Work
            </span>

            <h2 className="max-w-2xl font-Nunito text-4xl font-bold leading-tight tracking-[-0.045em] text-[#101638] md:text-5xl lg:text-6xl">
              Selected projects.
              <span className="text-accent"> Real work.</span>
            </h2>
          </div>

          <p className="max-w-md font-Nunito text-base leading-7 text-secondary">
            A look at some of the websites and digital experiences we've
            been working on.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-[28px] border border-white/5 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-6"
            >
              {/* Project image */}
              <div className="relative h-57 overflow-hidden rounded-2xl bg-[#101638] lg:h-94.5">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="h-full w-full object-contain object-top"
                />
              </div>

              {/* Project information */}
              <div className="px-1 pt-6 md:px-2 md:pt-8">

                {/* Status and category */}
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-Nunito text-xs font-semibold ${project.statusColor}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {project.status}
                  </span>

                  <span className="font-Nunito text-xs font-semibold uppercase tracking-wider text-secondary">
                    {project.category}
                  </span>
                </div>

                {/* Title and description */}
                <h3 className="mb-3 font-Nunito text-3xl font-bold tracking-tight text-[#101638] md:text-4xl">
                  {project.title}
                </h3>

                <p className="max-w-5xl font-Nunito text-sm leading-7 text-secondary md:text-base">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-[#eae6dc] bg-[#fcf9f0] px-4 py-2 font-Nunito text-xs font-semibold text-[#101638]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Website link */}
                <div className="mt-8 border-t border-[#eeeae2] pt-6">
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#101638] px-6 py-3.5 font-Nunito text-sm font-bold text-white transition-all duration-300 hover:bg-accent"
                  >
                    Visit Website
                    <ExternalLink
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#101638] p-8 md:flex-row md:p-10">
          <div>
            <h3 className="font-Nunito text-2xl font-bold text-white md:text-3xl">
              Have a project in mind?
            </h3>
            <p className="mt-2 font-Nunito text-sm text-white/65">
              Let's create something that works for your business.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#FCE613] px-6 py-3.5 font-Nunito text-sm font-bold text-[#101638] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
