"use client";

import { useState } from "react";
import { MoveRight, Menu, X } from "lucide-react";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-[#0B1326] px-5 py-3 md:px-10 lg:px-16 xl:px-25 animate-[navbar-in_0.6s_ease-out_both]">
      <style>{`
        @property --angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }

        @keyframes navbar-in {
          from {
            opacity: 0;
            transform: translateY(-16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes link-in {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes border-beam-spin {
          to {
            --angle: 360deg;
          }
        }
      `}</style>

      {/* ================= HEADER ================= */}

      <div className="flex items-center justify-between">

        {/* LOGO */}

        <div>
          <a href="#hero" onClick={closeMenu}>
            <img
              src="/images/logo2.png"
              alt="Emdad Logistics"
              className="w-28 md:w-32"
            />
          </a>
        </div>

        {/* ================= DESKTOP MENU ================= */}

        <div className="hidden lg:flex items-center gap-8 xl:gap-10 text-[#9CA3AF]">

          <a
            href="#hero"
            className="relative text-[16px] font-medium transition-colors duration-300 hover:text-white
            after:content-[''] after:absolute after:left-0 after:-bottom-1.5
            after:h-[2px] after:w-0 after:bg-[#ed5a22]
            after:transition-all after:duration-300
            hover:after:w-full"
          >
            Home
          </a>

          <a
            href="#about"
            className="relative text-[16px] font-medium transition-colors duration-300 hover:text-white
            after:content-[''] after:absolute after:left-0 after:-bottom-1.5
            after:h-[2px] after:w-0 after:bg-[#ed5a22]
            after:transition-all after:duration-300
            hover:after:w-full"
          >
            About Us
          </a>

          <a
            href="#services"
            className="relative text-[16px] font-medium transition-colors duration-300 hover:text-white
            after:content-[''] after:absolute after:left-0 after:-bottom-1.5
            after:h-[2px] after:w-0 after:bg-[#ed5a22]
            after:transition-all after:duration-300
            hover:after:w-full"
          >
            Services
          </a>

          <a
            href="#location"
            className="relative text-[16px] font-medium transition-colors duration-300 hover:text-white
            after:content-[''] after:absolute after:left-0 after:-bottom-1.5
            after:h-[2px] after:w-0 after:bg-[#ed5a22]
            after:transition-all after:duration-300
            hover:after:w-full"
          >
            Solutions
          </a>

          <a
            href="#contact"
            className="relative text-[16px] font-medium transition-colors duration-300 hover:text-white
            after:content-[''] after:absolute after:left-0 after:-bottom-1.5
            after:h-[2px] after:w-0 after:bg-[#ed5a22]
            after:transition-all after:duration-300
            hover:after:w-full"
          >
            Contact
          </a>

        </div>

        {/* ================= DESKTOP CTA ================= */}

        <div className="hidden lg:block">

          <a href="#form">

            <button
              className="
                group
                relative
                isolate
                flex
                items-center
                gap-2
                overflow-visible
                rounded-md
                bg-[#ed5a22]
                px-4
                py-2
                text-white
                transition-transform
                duration-300
                hover:-translate-y-0.5
                hover:shadow-[0_8px_24px_rgba(237,90,34,0.35)]

                before:content-['']
                before:absolute
                before:inset-0
                before:-z-10
                before:rounded-[inherit]
                before:p-[2px]
                before:[--angle:0deg]
                before:[background:conic-gradient(from_var(--angle),transparent_0%,#ffffff_8%,#ed5a22_18%,transparent_28%)]
                before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]
                before:[mask-composite:exclude]
                before:[-webkit-mask-composite:xor]
                before:animate-[border-beam-spin_2.8s_linear_infinite]
                before:pointer-events-none
              "
            >
              <span className="uppercase font-semibold">
                Request Quote
              </span>

              <MoveRight
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

            </button>

          </a>

        </div>

        {/* ================= MOBILE MENU BUTTON ================= */}

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center justify-center text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X className="size-7" />
          ) : (
            <Menu className="size-7" />
          )}
        </button>

      </div>

      {/* ================= MOBILE MENU ================= */}

      <div
        className={`
          overflow-hidden
          transition-all
          duration-300
          lg:hidden

          ${
            menuOpen
              ? "max-h-[500px] opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >

        <div className="flex flex-col gap-5 border-t border-white/10 pt-5 mt-4">

          <a
            href="#hero"
            onClick={closeMenu}
            className="text-[#9CA3AF] transition-colors duration-300 hover:text-white"
          >
            Home
          </a>

          <a
            href="#about"
            onClick={closeMenu}
            className="text-[#9CA3AF] transition-colors duration-300 hover:text-white"
          >
            About Us
          </a>

          <a
            href="#services"
            onClick={closeMenu}
            className="text-[#9CA3AF] transition-colors duration-300 hover:text-white"
          >
            Services
          </a>

          <a
            href="#location"
            onClick={closeMenu}
            className="text-[#9CA3AF] transition-colors duration-300 hover:text-white"
          >
            Solutions
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
            className="text-[#9CA3AF] transition-colors duration-300 hover:text-white"
          >
            Contact
          </a>

          {/* MOBILE CTA */}

          <a
            href="#form"
            onClick={closeMenu}
            className="group flex w-full items-center justify-center gap-2 rounded-md bg-[#ed5a22] px-4 py-3 text-white"
          >
            <span className="font-semibold uppercase">
              Request Quote
            </span>

            <MoveRight
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>

    </nav>
  );
};