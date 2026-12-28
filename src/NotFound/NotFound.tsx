import {
  ArrowLeft,
  ArrowUpRight,
  Home,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../Elements/SEO";

const NotFound = () => {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you are looking for does not exist."
        path="/404"
      />

      <section className="relative flex min-h-[75vh] items-center overflow-hidden bg-white px-5 py-10 lg:px-16">

        {/* Background Decoration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 h-112 w-md -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/4 blur-[100px]" />

          <div className="absolute left-[15%] top-[20%] h-2 w-2 rounded-full bg-accent/20" />
          <div className="absolute bottom-[20%] right-[15%] h-3 w-3 rounded-full bg-accent/20" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center">

          {/* Badge */}
          <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-2 font-Nunito text-[11px] font-bold uppercase tracking-widest text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Error 404
          </span>

          {/* 404 Illustration */}
          <div className="relative mx-auto mb-4 flex h-48 max-w-md items-center justify-center sm:h-60">

            {/* Decorative Circle */}
            <div className="absolute h-44 w-44 rounded-full bg-accent/6 sm:h-56 sm:w-56" />

            <div className="absolute h-36 w-36 rounded-full border border-dashed border-accent/20 sm:h-48 sm:w-48" />

            {/* Decorative Icons */}
            <Sparkles
              size={28}
              className="absolute right-[12%] top-[15%] text-accent sm:right-[10%]"
            />

            <span className="absolute bottom-[18%] left-[12%] h-4 w-4 rounded-full border-2 border-accent/40" />

            <span className="absolute left-[18%] top-[18%] h-2 w-2 rounded-full bg-accent/40" />

            {/* Number */}
            <span className="relative font-Nunito text-[120px] font-extrabold leading-none tracking-[-0.12em] text-dark sm:text-[170px]">
              4
              <span className="text-accent">0</span>
              4
            </span>
          </div>

          {/* Content */}
          <h1 className="font-Nunito text-4xl font-bold leading-[1.1] tracking-tight text-dark sm:text-5xl md:text-6xl">
            This page
            <span className="block font-Kalam font-semibold text-accent">
              doesn't exist.
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-md font-Nunito text-sm leading-7 text-secondary sm:text-base">
            The page you're looking for might have moved, been
            removed, or the link might be incorrect.
          </p>

          {/* Actions */}
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <Link
              to="/"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-accent px-7 py-4 font-Nunito text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-dark sm:w-auto"
            >
              <Home size={18} />
              Back to homepage
              <ArrowLeft
                size={16}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>

            <Link
              to="/services"
              className="group flex w-full items-center justify-center gap-3 rounded-full border border-[#e9eaf0] bg-white px-7 py-4 font-Nunito text-sm font-bold text-dark transition-all duration-300 hover:border-accent hover:text-accent sm:w-auto"
            >
              Explore services
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Bottom Text */}
          <p className="mt-8 font-Nunito text-xs text-secondary">
            Something doesn't look right?{" "}
            <Link
              to="/contact"
              className="font-bold text-accent transition-colors hover:text-dark"
            >
              Let us know.
            </Link>
          </p>
        </div>
      </section>
    </>
  );
};

export default NotFound;