
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  MonitorSmartphone,
  LayoutTemplate,
  Code2,
  RefreshCw,
} from "lucide-react";

const services = [
  {
    name: "Business Websites",
    description: "Professional websites for businesses.",
    href: "/services/business-websites",
    icon: MonitorSmartphone,
  },
  {
    name: "Portfolio Websites",
    description: "Showcase your work and personal brand.",
    href: "/services/portfolio-websites",
    icon: LayoutTemplate,
  },
  {
    name: "Landing Pages",
    description: "Focused pages built around your offer.",
    href: "/services/landing-pages",
    icon: Code2,
  },
  {
    name: "Website Redesign",
    description: "Give your existing website a new look.",
    href: "/services/website-redesign",
    icon: RefreshCw,
  },
];

const navigation = [
  { name: "Our work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Blogs", href: "/blogs" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const location = useLocation();

  const isServicesActive = location.pathname.startsWith("/services");

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="relative z-50 mx-auto flex max-w-375 items-center justify-between px-6 py-6 md:px-12 lg:px-16">

      {/* LOGO */}
      <NavLink
        to="/"
        onClick={closeMenu}
        className="flex shrink-0 items-center gap-2"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-xl font-bold text-white">
          A.
        </div>

        <span className="text-2xl font-semibold tracking-tight text-dark">
          approach<span className="text-accent">.</span>
        </span>
      </NavLink>

      {/* DESKTOP NAVIGATION */}
      <nav className="hidden items-center gap-9 lg:flex">

        {/* SERVICES DROPDOWN */}
        <div className="group relative py-3">

          <button
            type="button"
            className={`group relative flex items-center cursor-pointer gap-1 rounded-full px-5 py-2.5 text-[15px] font-medium transition-all duration-300 ${isServicesActive
                ? "bg-accent text-white"
                : "text-dark hover:bg-accent hover:text-accent-light"
              }`}
            aria-haspopup="true"
          >
            Services

            <ChevronDown
              size={15}
              className="transition-transform duration-300 group-hover:rotate-180"
            />
          </button>

          {/* DROPDOWN */}
          <div className="invisible absolute left-1/2 top-full w-85 -translate-x-1/2 translate-y-3 rounded-3xl border border-[#eeeae2] bg-white p-3 opacity-0 shadow-[0_20px_60px_rgba(15,30,80,0.12)] transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

            <div className="px-4 pb-3 pt-2">
              <p className="font-Nunito text-xs font-semibold uppercase tracking-widest text-secondary">
                What we offer
              </p>
            </div>

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <NavLink
                  key={service.name}
                  to={service.href}
                  className={({ isActive }) =>
                    `flex items-center gap-4 rounded-2xl p-3 transition-colors ${isActive ? "bg-accent" : "hover:bg-accent-light"
                    }`
                  }
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div>
                    <p className="font-Nunito text-sm font-bold text-dark">
                      {service.name}
                    </p>

                    <p className="mt-1 font-Nunito text-xs text-secondary">
                      {service.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={15}
                    className="ml-auto text-secondary transition-transform group-hover:translate-x-1"
                  />
                </NavLink>
              );
            })}

            <div className="mt-2 border-t border-accent-light px-3 pt-3">
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-2 py-2 font-Nunito text-sm font-semibold transition-colors hover:bg-accent-light ${isActive ? "text-accent" : "text-accent"
                  }`
                }
              >
                Explore all services
                <ArrowRight size={16} />
              </NavLink>
            </div>
          </div>
        </div>

        {/* OTHER DESKTOP LINKS */}
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `rounded-full px-5 py-2.5 text-[15px] font-medium transition-all duration-300 ${isActive
                ? "bg-accent text-white"
                : "text-dark hover:bg-[#f8f7fc] hover:text-accent"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* DESKTOP CTA */}
      <div className="hidden lg:block">
        <NavLink
          to="/contact"
          className="flex items-center gap-3 rounded-full bg-dark px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent"
        >
          Let's talk
          <ArrowRight size={17} />
        </NavLink>
      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        className="rounded-full bg-dark p-3 text-white lg:hidden"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="absolute left-5 right-5 top-20 flex flex-col gap-2 rounded-3xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-xl lg:hidden">

          {/* MOBILE SERVICES */}
          <div>
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              className={`flex w-full items-center justify-between rounded-xl border-l-[3px] px-4 py-3 font-Nunito font-semibold transition-all ${isServicesActive
                  ? "border-accent bg-[#f1efff] text-accent"
                  : "border-transparent text-dark hover:bg-[#f8f7fc]"
                }`}
              aria-expanded={servicesOpen}
            >
              Services

              <ChevronDown
                size={18}
                className={`transition-transform ${servicesOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {servicesOpen && (
              <div className="ml-4 mt-2 flex flex-col gap-1 border-l-2 border-accent/30 pl-3">

                {services.map((service) => (
                  <NavLink
                    key={service.name}
                    to={service.href}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-3 font-Nunito text-sm font-medium transition-colors ${isActive
                        ? "bg-[#f1efff] text-accent"
                        : "text-secondary hover:bg-[#f8f7fc] hover:text-accent"
                      }`
                    }
                  >
                    {service.name}
                  </NavLink>
                ))}

                <NavLink
                  to="/services"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 font-Nunito text-sm font-bold ${isActive ? "bg-[#f1efff] text-accent" : "text-accent"
                    }`
                  }
                >
                  Explore all services 
                </NavLink>
              </div>
            )}
          </div>

          {/* MOBILE NAVIGATION LINKS */}
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-xl border-l-[3px] px-4 py-3 font-Nunito font-semibold transition-all duration-300 ${isActive
                  ? "border-accent bg-[#f1efff] text-accent"
                  : "border-transparent text-dark hover:bg-[#f8f7fc]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          {/* MOBILE CTA */}
          <NavLink
            to="/contact"
            onClick={closeMenu}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-dark py-4 font-semibold text-white transition-colors hover:bg-accent"
          >
            Let's talk
            <ArrowRight size={17} />
          </NavLink>
        </div>
      )}
    </header>
  );
};

export default Navbar;
