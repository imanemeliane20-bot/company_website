
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { blogPosts } from "../Data/blogPosts";

const faqCategories = [
  "General",
  "Services",
  "Pricing & Delivery",
];

const faqData: Record<
  string,
  { question: string; answer: string }[]
> = {
  General: [
    {
      question: "What is Approach?",
      answer:
        "Approach is a web design and development agency focused on creating modern, responsive and functional websites for businesses, professionals and individuals.",
    },
    {
      question: "Who do you work with?",
      answer:
        "We work with businesses, entrepreneurs, freelancers, creatives and individuals looking to establish or improve their online presence.",
    },
    {
      question: "How does the development process work?",
      answer:
        "We start by understanding your requirements, then move through planning, design, development and testing before delivering your completed website.",
    },
    {
      question: "Can I request a completely custom website?",
      answer:
        "Yes. We offer custom development for projects that require specific layouts, functionality or integrations beyond our standard packages. Contact us to discuss your requirements.",
    },
  ],

  Services: [
    {
      question: "What types of websites do you develop?",
      answer:
        "We develop business websites, portfolio websites, landing pages and redesigned websites. We also offer more advanced solutions involving database integration and administration dashboards.",
    },
    {
      question: "Will my website work on mobile devices?",
      answer:
        "Yes. Responsive design is included in all our packages. Your website will adapt to different screen sizes, including smartphones, tablets and desktop computers.",
    },
    {
      question: "Can you integrate a database and admin dashboard?",
      answer:
        "Yes. Database integration and an administration dashboard are included in our Premium package. The specific functionality will be agreed upon before development begins.",
    },
    {
      question: "Will I be able to manage my website content?",
      answer:
        "Our Standard and Premium packages include an editable content file. The Premium package also includes an admin dashboard. The exact editing capabilities depend on the agreed implementation.",
    },
    {
      question: "Do you provide hosting and domain registration?",
      answer:
        "Hosting and domain registration are not included in our standard packages. We can discuss the setup requirements and any additional costs before starting your project.",
    },
  ],

  "Pricing & Delivery": [
    {
      question: "How much does a website cost?",
      answer:
        "We offer three packages: Basic at $70, Standard at $85 and Premium at $100. Each package includes different features and development requirements.",
    },
    {
      question: "How long does website development take?",
      answer:
        "Our estimated delivery times are 1 day for Basic, 3 days for Standard and 6 days for Premium. These timelines depend on receiving the necessary content, information and approvals on time.",
    },
    {
      question: "How many revisions are included?",
      answer:
        "Basic includes 2 revisions, Standard includes 3 revisions and Premium includes unlimited revisions. Revisions should relate to the agreed project scope.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "Available payment methods will be communicated when your project quotation or order is confirmed. Any payment terms will be agreed upon before work begins.",
    },
    {
      question: "Can I request additional features?",
      answer:
        "Absolutely. If you need functionality beyond your selected package, we can discuss your requirements and provide a separate quotation where necessary.",
    },
  ],
};

const HomeFAQ = () => {
  const [activeCategory, setActiveCategory] = useState("General");
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const questions = faqData[activeCategory];

  return (
    <section
      id="faq"
      className="relative overflow-hidden px-6 py-16 lg:py-20"
>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* LEFT: FEATURED BLOG ARTICLES */}
          <div className="flex flex-col">

            {/* Heading */}
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-Kalam font-bold text-xl text-accent lg:text-3xl">
                Explore Related Insights
              </h2>
            </div>

            {/* Static Articles */}
            <div className="space-y-5">

              {/* Article 01 */}
              <div>
                <Link
                  to={`/blogs/${blogPosts[0].slug}`}
                  className="group grid min-h-36 max-h-45 grid-cols-[40%_1fr] overflow-hidden border border-dark/70 transition-shadow duration-300 hover:shadow-lg hover:shadow-accent/10"
                >
                  <div className="overflow-hidden">
                    <img
                      src={blogPosts[0].image}
                      alt={blogPosts[0].title}
                      loading="lazy"
                      className="h-full min-h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-center gap-3 p-4 md:p-6">
                    <span className="font-body text-[10px] font-semibold uppercase tracking-widest">
                      {blogPosts[0].category}
                    </span>

                    <h3 className="font-Nunito text-base font-normal leading-snug  md:text-xl">
                      {blogPosts[0].title}
                    </h3>

                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider  transition-colors group-hover:text-accent">
                      Read article
                    </span>
                  </div>
                </Link>
              </div>

              {/* Article 02 */}
              <div>
                <Link
                  to={`/blogs/${blogPosts[1].slug}`}
                  className="group grid min-h-36 max-h-45 grid-cols-[40%_1fr] overflow-hidden border border-dark/70 transition-shadow duration-300 hover:shadow-lg hover:shadow-accent/10"
                >
                  <div className="overflow-hidden">
                    <img
                      src={blogPosts[1].image}
                      alt={blogPosts[1].title}
                      loading="lazy"
                      className="h-full min-h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-center gap-3 p-4 md:p-6">
                    <span className="font-body text-[10px] font-semibold uppercase tracking-widest">
                      {blogPosts[1].category}
                    </span>

                    <h3 className="font-Nunito text-base font-normal leading-snug md:text-xl">
                      {blogPosts[1].title}
                    </h3>

                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider  transition-colors group-hover:text-accent">
                      Read article
                    </span>
                  </div>
                </Link>
              </div>

              {/* Article 03 */}
              <div>
                <Link
                  to={`/blogs/${blogPosts[2].slug}`}
                  className="group grid min-h-36 max-h-45 grid-cols-[40%_1fr] overflow-hidden border border-dark/70 transition-shadow duration-300 hover:shadow-lg hover:shadow-accent/10"
                >
                  <div className="overflow-hidden">
                    <img
                      src={blogPosts[2].image}
                      alt={blogPosts[2].title}
                      loading="lazy"
                      className="h-full min-h-36 w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-center gap-3 p-4 md:p-6">
                    <span className="font-body text-[10px] font-semibold uppercase tracking-widest ">
                      {blogPosts[2].category}
                    </span>

                    <h3 className="font-Nunito text-base font-normal leading-snug  md:text-xl">
                      {blogPosts[2].title}
                    </h3>

                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider  transition-colors group-hover:text-accent">
                      Read article
                    </span>
                  </div>
                </Link>
              </div>

            </div>

            {/* Read More */}
            <div className="mt-3 w-fit">
              <Link
                to="/blogs"
                className="flex items-center gap-3 font-Kalam text-white rounded-lg bg-accent px-3 py-2 text-lg font-normal  transition-colors hover:bg-accent/90"
              >
                Read More Blogs
                
              </Link>
            </div>
          </div>          
{/* RIGHT: FAQ */}
<div className="relative">

  {/* Heading */}
  <div className="mb-10">
    <h2 className="font-Kalam text-3xl font-semibold text-dark lg:text-4xl">
      Frequently Asked Questions
    </h2>
  </div>

  {/* Categories */}
  <div className="mb-8 flex flex-wrap gap-2 rounded-xl p-2">
    {faqCategories.map((category) => (
      <button
        key={category}
        type="button"
        onClick={() => {
          setActiveCategory(category);
          setOpenQuestion(null);
        }}
        className={`rounded-lg cursor-pointer px-4 py-3 font-Nunito text-sm font-semibold transition-all duration-300 md:text-base ${
          activeCategory === category
            ? "bg-accent text-white shadow-md shadow-accent/20"
            : "text-dark/60 hover:bg-white/5 hover:text-accent"
        }`}
      >
        {category}
      </button>
    ))}
  </div>

  {/* Questions */}
  <div key={activeCategory} className="space-y-3">
    {questions.map((item, index) => {
      const isOpen = openQuestion === index;

      return (
        <div
          key={item.question}
          className={`overflow-hidden rounded-xl border transition-all duration-300 ${
            isOpen
              ? "border-white/30 bg-white/3 shadow-md shadow-white/5"
              : "border-white/10 bg-white hover:border-white/30 hover:shadow-sm"
          }`}
        >
          <button
            type="button"
            onClick={() =>
              setOpenQuestion(isOpen ? null : index)
            }
            aria-expanded={isOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-5 px-5 py-6 text-left md:px-6"
          >
            <span
              className={`font-Nunito text-base font-semibold transition-colors duration-300 md:text-lg ${
                isOpen ? "text-accent" : "text-dark"
              }`}
            >
              {item.question}
            </span>

            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                isOpen
                  ? "rotate-180 bg-accent text-white"
                  : "bg-dark/5 text-dark/60"
              }`}
            >
              <ChevronDown size={19} />
            </span>
          </button>

          {isOpen && (
            <div className="px-5 pb-6 md:px-6">
              <div className="mb-4 h-px w-full bg-accent/10" />

              <p className="max-w-2xl font-Serif text-base leading-7 text-dark/65">
                {item.answer}
              </p>
            </div>
          )}
        </div>
      );
    })}
  </div>

  {/* Contact link */}
  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-dark/4 px-5 py-5">
    <p className="font-Kalam text-base text-dark/70">
      Didn't find your answer?
    </p>

    <Link
      to="/contact"
      className="group inline-flex underline items-center gap-2 font-Kalam text-base font-semibold text-accent transition-colors hover:text-dark"
    >
      Get in touch
    </Link>
  </div>

</div>

        </div>
      </div>
    </section>
  );
};

export default HomeFAQ;