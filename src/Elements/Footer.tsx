import { Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const openCookieSettings = () => {
    window.dispatchEvent(
      new Event("approach-open-cookie-settings")
    );
  };

  const navigationLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Our Work", path: "/work" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
    { name: "Process", path: "/process" },
    { name: "Compare Packages", path: "/compare-packages" },

  ];
  const legal = [
    {
      name: 'Privacy Policy',
      link: '/privacy-policy',
    },
    {
      name: 'Terms & Conditions',
      link: '/terms-&-conditions',
    },
    {
      name: 'Legal Notice',
      link: '/legal-notice',
    },
    {
      name: 'Refund Policy',
      link: '/refund-policy',
    }, {
      name: 'Cancellation Policy',
      link: '/cancellation-policy',
    }
  ]
  const services = [
    "Website Design",
    "Web Development",
    "Portfolio Websites",
    "Landing Pages",
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/",
      icon: FaInstagram,
      classIcon: "text-[#e02f82]",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/",
      icon: FaFacebookF,
      classIcon: "text-white rounded-full p-1 bg-[#323addfb]",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/",
      icon: FaLinkedinIn,
      classIcon: "text-white p-1 bg-[#4353cffb]",

    },
    {
      name: "X",
      href: "https://x.com/",
      icon: FaXTwitter,
      classIcon: "text-white p-1 bg-dark",

    },
  ];
 
  return (
    <footer className="relative overflow-hidden bg-dark text-white">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-accent/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-accent/30 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 md:px-12 lg:px-16">

        {/* Top section */}
        <div className="grid gap-14 border-b border-white/10 pb-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] lg:gap-10">

          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="inline-block">
              <span className="font-Nunito text-4xl font-bold tracking-tight">
                Approach<span className="text-accent">.</span>
              </span>
            </Link>

            <p className="mt-6 font-Serif text-base leading-7 text-white/50">
              We create digital experiences that help businesses build their
              identity, connect with their audience and grow online.
            </p>

            <a
              href="mailto:hello@approach.com"
              className="mt-7 inline-flex items-center gap-3 font-Nunito text-sm text-white transition-colors hover:text-accent"
            >
              <Mail size={17} className="text-accent" />
              hello@approach.com
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 font-Nunito text-lg font-semibold">
              Explore
            </h3>

            <ul className="space-y-1">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center cursor-pointer gap-2 font-body text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {link.name}

                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-Nunito text-lg font-semibold">
              What We Do
            </h3>

            <ul className="space-y-1">
              {services.map((service) => (
                <li
                  key={service}
                  className="font-body cursor-pointer text-sm text-white/50 transition-colors hover:text-white"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
          {/* Legal links */}
          <div>
            <h3 className="mb-4 font-Nunito text-lg font-semibold">
              Legal
            </h3>
            <ul className="space-y-1">
              {legal.map((leg) => (
                <li key={leg.name}>
                  <Link
                    to={leg.link}
                    className="block items-center cursor-pointer gap-5 font-body text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {leg.name}
                  </Link>
                </li>

              ))}
            </ul>

          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 font-Nunito text-lg font-semibold">
              Get in Touch
            </h3>

            <p className="font-body text-sm leading-6 text-white/50">
              Have a project in mind? Let's discuss how we can bring your
              ideas to life.
            </p>

            <Link
              to="/contact"
              className="group mt-6 inline-flex items-center gap-3 rounded-lg bg-accent px-5 py-3 font-Nunito text-sm font-semibold text-white transition-all duration-300 hover:bg-accent/80 hover:shadow-lg hover:shadow-accent/20"
            >
              Start a Project
            </Link>

            <div className="mt-8 flex items-center gap-3 text-sm text-white/40">
              <MapPin size={16} className="text-accent" />
              Available Worldwide
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col items-center justify-between gap-6 py-7 md:flex-row">

          <p className="font-body text-xs text-white/80">
            © {currentYear} Approach. All rights reserved.
          </p>

          <button
            type="button"
            onClick={openCookieSettings}
            className="font-body cursor-pointer text-xs text-white/50 transition-colors hover:text-accent"
          >
            Cookie Settings
          </button>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300 hover:-translate-y-1 text-white`}
                >
                  <Icon size={25} className={`${social.classIcon}`} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
