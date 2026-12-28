import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";

const navigation = [
  { name: "Services", href: "/services" },
  { name: "Our work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Blogs", href: "/blogs" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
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
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `rounded-full px-5 py-2.5 text-[15px] font-medium transition-all duration-300 ${
                isActive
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
          SignIn
        </NavLink>
      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        className="rounded-full bg-dark p-3 text-white lg:hidden"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* MOBILE MENU */}
      {menuOpen && (
        <nav className="absolute left-5 right-5 top-20 flex flex-col gap-2 rounded-3xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-xl lg:hidden">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-xl border-l-[3px] px-4 py-3 font-Nunito font-semibold transition-all duration-300 ${
                  isActive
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
        </nav>
      )}
    </header>
  );
};

export default Navbar;