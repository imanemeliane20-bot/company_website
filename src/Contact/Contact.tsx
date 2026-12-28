
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  SiInstagram,
  SiFacebook,
  SiX,
} from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import SEO from "../Elements/SEO";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const phoneNumber = "212696665112";

    const message = `
Hello! I would like to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Service: ${formData.service}
Budget: ${formData.budget || "Not specified"}

Project details:
${formData.message}
    `;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="overflow-hidden bg-white">
<SEO
  title="Contact Us"
  description="Get in touch with Approach to discuss your website project, request a quotation or learn more about our web development services."
  path="/contact"
/>
      {/* CONTACT SECTION */}
      <section className="relative px-6 pb-24 pt-2 md:px-12 md:pt-10 lg:px-16">
        <div className="relative mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">

          {/* LEFT SIDE */}
          <div className="flex flex-col gap-10">

            {/* INTRODUCTION */}
            <div>
              <h1 className="font-Nunito text-4xl font-bold leading-[1.1] tracking-tight text-[#101638]  xl:text-6xl">
                Let's create something
                <span className="block font-Kalam font-semibold text-accent">
                  meaningful together.
                </span>
              </h1>

              <p className="mt-8 max-w-xl font-Serif text-base leading-8 text-secondary md:text-lg">
                Have an idea, a project or simply a question? Tell us a little
                about what you're looking for. I'd be happy to hear from you.
              </p>
            </div>

            {/* CONTACT INFORMATION */}
            <div className="">
              <h2 className="font-Nunito text-2xl font-bold text-[#101638]">
                Let's talk about your project.
              </h2>

              <p className="mt-4 max-w-sm font-Serif text-sm leading-7 text-secondary">
                Whether you need a new website, a redesign or a digital
                portfolio, I'm here to help turn your ideas into reality.
              </p>

              {/* CONTACT DETAILS + SOCIAL LINKS */}
              <div className="mt-8 grid grid-cols-2 gap-6">

                {/* LEFT: EMAIL + PHONE */}
                <div className="space-y-5">

                  {/* EMAIL */}
                  <div>
                    <span className="font-body text-[10px] font-bold uppercase tracking-[0.15em] text-secondary">
                      Email
                    </span>

                    <a
                      href="mailto:hello@approach.com"
                      className="mt-1 block w-fit font-Kalam text-base font-bold text-dark underline transition-colors hover:text-accent"
                    >
                      hello@approach.com
                    </a>
                  </div>

                  {/* PHONE / WHATSAPP */}
                  <div>
                    <span className="font-body text-[10px] font-bold uppercase tracking-[0.15em] text-secondary">
                      Phone / WhatsApp
                    </span>

                    <a
                      href="https://wa.me/212696665112"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 block w-fit font-Kalam text-base font-bold text-dark underline transition-colors hover:text-accent"
                    >
                      +212 6 96 66 51 12
                    </a>
                  </div>

                </div>

                {/* RIGHT: SOCIAL LINKS */}
                <div>
                  <span className="font-body text-xs font-bold uppercase tracking-[0.15em] text-secondary">
                    Follow along
                  </span>

                  <div className="mt-5 flex flex-wrap gap-3">

                    {/* INSTAGRAM */}
                    <a
                      href="https://www.instagram.com/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#101638]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#E4405F]/30 hover:bg-[#E4405F]/5"
                    >
                      <SiInstagram size={19} color="#E4405F" />
                    </a>

                    {/* FACEBOOK */}
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#101638]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0866FF]/30 hover:bg-[#0866FF]/5"
                    >
                      <SiFacebook size={19} color="#0866FF" />
                    </a>
                     <a
                      href="https://www.linkedin.com/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="X"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#4353cffb]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#4353cffb]/30 hover:bg-[#4353cffb]/10"
                    >
                      <FaLinkedinIn size={23} className="text-white p-1 bg-[#4353cffb]" />
                    </a>
                    {/* X */}
                    <a
                      href="https://x.com/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="X"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#101638]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-black/30 hover:bg-black/5"
                    >
                      <SiX size={17} color="#000000" />
                    </a>

                  </div>
                </div>

              </div>
            </div>
            </div>

            {/* RIGHT SIDE: CONTACT FORM */}
            <div className="rounded-2xl border border-[#101638]/10 bg-white p-6 sm:p-9">

              <div className="mb-8">
                <span className="font-body text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Project inquiry
                </span>

                <h2 className="mt-3 font-Nunito text-2xl font-bold text-accent sm:text-3xl">
                  Tell us about your project.
                </h2>

                <p className="mt-2 font-Serif text-sm leading-6 text-secondary">
                  Fill in the details below and I'll get back to you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* NAME + EMAIL */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block font-body text-xs font-bold text-dark"
                    >
                      Your name
                      <span className="ml-1 text-[#e02222]">*</span>
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="First and last name"
                      className="w-full rounded-lg border border-dark/10 bg-white px-4 py-3.5 font-body text-sm text-dark outline-none transition-all placeholder:text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block font-body text-xs font-bold text-[#101638]"
                    >
                      Email address
                      <span className="ml-1 text-[#e02222]">*</span>
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="company@example.com"
                      className="w-full rounded-lg border border-[#101638]/10 bg-white px-4 py-3.5 font-body text-sm text-[#101638] outline-none transition-all placeholder:text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/10"
                    />
                  </div>

                </div>

                {/* SERVICE + BUDGET */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block font-body text-xs font-bold text-[#101638]"
                    >
                      What do you need?
                      <span className="ml-1 text-[#e02222]">*</span>
                    </label>

                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-lg border border-dark/10 bg-white px-4 py-3.5 font-body text-sm text-dark outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/10"
                    >
                      <option value="">Select a service</option>
                      <option value="Business Website">Business Website</option>
                      <option value="Portfolio Website">Portfolio Website</option>
                      <option value="Landing Page">Landing Page</option>
                      <option value="Website Redesign">Website Redesign</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="mb-2 block font-body text-xs font-bold text-[#101638]"
                    >
                      Estimated budget
                    </label>

                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-lg border border-dark/10 bg-white px-4 py-3.5 font-body text-sm text-dark outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/10"
                    >
                      <option value="">Select your budget</option>
                      <option value="Under $100">Under $100</option>
                      <option value="$100 - $300">$100 - $300</option>
                      <option value="$300 - $500">$300 - $500</option>
                      <option value="$500+">$500+</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>

                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-body text-xs font-bold text-dark"
                  >
                    Tell us about your project
                    <span className="ml-1 text-[#e02222]">*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Goal, audience, key features, useful links and any details that might help..."
                    className="w-full resize-none rounded-lg border border-dark/10 bg-white px-4 py-3.5 font-body text-sm leading-6 text-dark outline-none transition-all placeholder:text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/10"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-accent px-7 py-4 font-Nunito text-sm font-bold text-white transition-all duration-300 hover:bg-accent/90"
                >
                  Send project inquiry

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </button>

                <p className="text-center font-body text-[10px] leading-5 text-secondary">
                  Your information will only be used to respond to your inquiry.
                </p>

              </form>
            </div>
          </div>
      </section>
    </main>
  );
};

export default Contact;
