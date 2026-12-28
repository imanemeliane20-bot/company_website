
import { useState } from "react";
import {
 X,
} from "lucide-react";
import SEO from "../Elements/SEO";


const projects = [
  {
    name: "Plome",
    category: "multi-page Website",
    description:
      "Designed and developed a modern, responsive photography website with an elegant editorial aesthetic, created to showcase photography services and creative work.",
    status: "Completed",
    tags: ["React", "Tailwincss","Photography", "Responsive Design"],
    image: "/photography_2.png",
    color: "bg-[#f2eee8]",
    link: "https://plome-eta.vercel.app/",
  },
  {
    name: "Shutter version 1",
    category: "multi-page Website",
    description:
      "A multi-page photography website designed to showcase creative work and help photographers connect with potential clients.Designed with a clean layout, bold typography, and vibrant orange accents to create a distinctive photography-focused experience.",
    status: "Completed",
    tags: ["React","Tailwindcss", "Photography", "Responsive Design"],
    image: "/photography_3.png",
    color: "bg-[#e9e5ef]",
    link: "https://shutter-coral.vercel.app/",
  },
  {
    name: "Shutter version 2",
    category: "multi-page Website",
    description:
      "A modern and responsive website designed for photographers to showcase their work, promote their services, and attract new clients. Features include beautiful photo galleries, dedicated service sections, smooth animations, a blog, and easy contact options.",
    status: "Completed",
       tags: ["React","Tailwindcss", "Photography", "Responsive Design"],
    image: "/photography_4.png",
    color: "bg-[#eeebff]",
    link: "https://shutter2.vercel.app/",
  },
  {
    name: "Lumière Privée",
    category: "Landing page",
    description:
      "An elegant Concierge landing page concept focused on presenting a premium offering, highlighting its key features and encouraging visitors to take action.",
    status: "Completed",
    tags: ["React","Tailwindcss","Landing Page", "Responsive Design"],
    image: "/landing-page_1.png",
    color: "bg-[#e9f1f4]",
    link: "https://lumi-re-priv-e-xn4b.vercel.app/",
  },
  {
    name: "Zakariya Portfolio",
    category: "Landing page",
    description:
      "A modern and professional portfolio website designed to showcase a web developer's skills, experience, and projects through a clean and visually appealing interface.The website features a personalized hero section, an introduction, and a dedicated services section highlighting Frontend, Backend, and Full Stack Development.",
    status: "Completed",
    tags: ["React","Tailwindcss", "Portfolio", "Landing Page", "Responsive Design"],
    image: "/Portfolio_1 .png",
    color: "bg-[#f3e9e4]",
    link: "https://portfolio-delta-rosy-4ji39mff4t.vercel.app/",
  },
  {
    name: "Shutter version 3",
    category: "multi-page Website",
    description:
      "A stylish and modern photography portfolio designed to showcase stunning images, highlight photography services, and attract new clients.Features include elegant photo galleries, service sections, an interactive FAQ, client testimonials, a photography blog, and a smooth, responsive design.",
    status: "Completed",
    tags: ["React","Tailwindcss", "Photography", "Responsive Design"],
    image: "/Photography_1.png",
    color: "bg-[#e9edf5]",
    link: "https://shutterversion3.vercel.app/",
  },
];

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-white px-5 pb-24 pt-10 md:px-10 lg:px-16">
      <SEO
  title="Our Work & Website Portfolio"
  description="Explore our website development and design projects, including business websites, creative portfolios and landing pages."
  path="/work"
/>
      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADER */}
        <header className="mb-14 max-w-2xl">
          <span className="font-body text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Our work
          </span>

          <h1 className="mt-4 font-Kalam text-4xl font-bold tracking-tight text-dark md:text-6xl">
            Selected projects<span className="text-accent">.</span>
          </h1>

          <p className="mt-5 max-w-xl font-Serif text-base leading-8 text-secondary">
            A collection of digital experiences built with thoughtful design,
            modern technologies and attention to detail.
          </p>
        </header>

        {/* PROJECT GRID */}
        <section className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => {
            const isSelected = selectedProject === index;

            return (
              <article
                key={project.name}
                className={`group overflow-hidden rounded-[20px] border border-dark bg-white transition-all duration-500 ${
                  isSelected
                    ? "col-span-full shadow-xl shadow-dark/6"
                    : "cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-dark/6"
                }`}
                onClick={() => {
                  if (!isSelected) setSelectedProject(index);
                }}
              >
                {isSelected ? (

                  /* EXPANDED PROJECT */
                  <div className="grid min-h-30 grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">

                    {/* LEFT: LARGE IMAGE */}
                    <div className={`relative min-h-80 overflow-hidden ${project.color} lg:min-h-90`}>
                      <img
                        src={project.image}
                        alt={`${project.name} website preview`}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />

                      {/* STATUS */}
                      <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2 font-body text-xs font-semibold text-dark shadow-sm backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        {project.status}
                      </span>
                    </div>

                    {/* RIGHT: PROJECT DETAILS */}
                    <div className="flex flex-col justify-between p-3 lg:p-5">

                      <div>
                        {/* TOP */}
                        <div className="flex items-center justify-between">
                          <span className="font-body text-xs font-bold uppercase tracking-[0.15em] text-accent">
                            Project overview
                          </span>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(null);
                            }}
                            aria-label="Collapse project"
                            className="flex h-10 w-10 items-center justify-center cursor-pointer rounded-full border border-dark/15 text-dark transition-all hover:border-accent hover:bg-accent hover:text-white"
                          >
                            <X size={19} />
                          </button>
                        </div>

                        {/* CATEGORY */}
                        <p className="mt-10 font-body text-[10px] font-semibold tracking-[0.15em] text-secondary">
                          {project.category}
                        </p>

                        {/* TITLE */}
                        <h2 className="mt-4 font-Nunito text-3xl font-bold leading-tight tracking-tight text-dark sm:text-4xl">
                          {project.name}
                        </h2>

                        {/* DESCRIPTION */}
                        <p className="mt-5 font-Serif text-sm leading-7 text-normal text-secondary sm:text-base">
                          {project.description}
                        </p>

                        {/* WHAT WE DELIVERED */}
                        <div className="">
                          <span className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-secondary">
                            What we delivered
                          </span>

                          <div className="space-y-3">
                            {project.tags.map((tag) => (
                              <div key={tag} className="flex items-center gap-3">
                                <span className="h-2 w-2 shrink-0 rotate-45 bg-accent" />
                                <span className="font-Nunito text-sm text-dark">
                                  {tag}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* PROJECT INFORMATION */}
                        <div className="mt-4 grid grid-cols-2 gap-5 border-dark/10 py-2">
                          <div>
                            <span className="font-body text-[10px] font-bold uppercase tracking-[0.15em] text-secondary">
                              Category
                            </span>
                            <p className="mt-1 font-Nunito text-sm font-semibold text-dark">
                              {project.category || "Website"}
                            </p>
                          </div>

                          <div>
                            <span className="font-body text-[10px] font-bold uppercase tracking-[0.15em] text-secondary">
                              Status
                            </span>
                            <p className="mt-1 font-Nunito text-sm font-semibold text-dark">
                              {project.status}
                            </p>
                          </div>
                        </div>

                        {/* TAGS */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-white px-3 py-2 font-body text-[10px] font-medium text-accent"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* ACTIONS */}
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={project.link}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (project.link === "#") e.preventDefault();
                          }}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-Kalam text-sm font-bold text-white transition-all hover:bg-accent/90"
                        >
                          Visit the site
                        </a>

                        <a
                          href="/contact"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 rounded-full border border-accent/15 px-6 py-3.5 font-Kalam text-sm font-semibold text-[#101638] transition-all hover:border-accent hover:text-accent"
                        >
                          Have a project in mind?
                        </a>
                      </div>

                    </div>
                  </div>

                ) : (

                  /* NORMAL PROJECT CARD */
                  <>
                    {/* PROJECT IMAGE */}
                    <div className={`relative overflow-hidden ${project.color}`}>
                      <img
                        src={project.image}
                        alt={`${project.name} website preview`}
                        className="h-[95%] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        loading="lazy"
                      />

                      {/* STATUS */}
                      <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 font-body text-[10px] font-semibold text-accent shadow-sm backdrop-blur-md">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.status === "Completed"
                              ? "bg-emerald-500"
                              : project.status === "In progress"
                                ? "bg-amber-500"
                                : "bg-accent"
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>

                    {/* PROJECT CONTENT */}
                    <div className="p-5">
                      <span className="font-body text-[10px] font-semibold tracking-[0.13em] text-secondary">
                        {project.category}
                      </span>

                      <h2 className="mt-2 font-Nunito text-2xl font-bold tracking-tight text-accent">
                        {project.name}
                      </h2>

                      <p className="mt-2 min-h-18 font-Serif text-sm  leading-6 text-secondary">
                        {project.description}
                      </p>

                      {/* TAGS */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-white px-2.5 py-1.5 font-body text-[10px] font-medium text-[#51476c]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* LINK */}
                      <div className="mt-5 pt-4">
                        <span className="inline-flex items-center gap-2 font-Kalam underline text-xs font-bold text-accent transition-colors group-hover:text-accent/80">
                          See the Project
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </article>
            );
          })}

        </section>
      </div>
    </main>
  );
};

export default Work;
