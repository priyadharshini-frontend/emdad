"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin, Mail, Phone } from "lucide-react";

/* =====================================================
   REVEAL ANIMATION
===================================================== */

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

const Reveal = ({
  children,
  delay = 0,
  className = "",
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`
        transition-all
        duration-700
        ease-out
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }
        ${className}
      `}
      style={{
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

/* =====================================================
   FOOTER LINK
===================================================== */

type FooterLinkProps = {
  children: React.ReactNode;
  href: string;
  delay?: number;
};

const FooterLink = ({
  children,
  href,
  delay = 0,
}: FooterLinkProps) => {
  return (
    <Reveal delay={delay}>
      <a
        href={href}
        className="
          group
          relative
          inline-block
          w-fit
          text-[14px]
          text-[#9CA3AF]
          transition-colors
          duration-300
          hover:text-white

          after:absolute
          after:left-0
          after:-bottom-1
          after:h-px
          after:w-0
          after:bg-[#ed5a22]
          after:transition-all
          after:duration-300

          hover:after:w-full
        "
      >
        {children}
      </a>
    </Reveal>
  );
};

/* =====================================================
   NAVIGATION DATA
===================================================== */

const quickLinks = [
  {
    name: "Home",
    href: "#hero",
  },
  {
    name: "About Us",
    href: "#about",
  },
  {
    name: "Services",
    href: "#services",
  },
  {
    name: "Solutions",
    href: "#location",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

/* =====================================================
   SERVICES DATA
===================================================== */

const ourServices = [
  "Road Transport",
  "Heavy Equipment Transportation",
  "Fleet & Lowbed Services",
  "Reefer Transportation",
  "Dump Truck Services",
  "Customs Clearance",
];

/* =====================================================
   FOOTER
===================================================== */

export const Footer = () => {
  return (
    <>
      {/* =================================================
          MAIN FOOTER
      ================================================= */}

      <footer
        id="contact"
        className="
          px-6
          py-10

          sm:px-8

          lg:px-16
          lg:py-14

          xl:px-25
        "
      >
        <div
          className="
            grid
            grid-cols-1
            gap-10

            sm:grid-cols-2

            lg:grid-cols-4
            lg:gap-8
          "
        >
          {/* =================================================
              COMPANY INFO
          ================================================= */}

          <Reveal delay={0}>
            <div>
              <a href="#hero">
                <img
                  src="/images/logo2.png"
                  alt="Emdad Logistics"
                  className="
                    w-32
                    transition-transform
                    duration-300
                    hover:scale-105
                  "
                />
              </a>

              <p
                className="
                  mt-4
                  max-w-sm
                  text-[14px]
                  leading-6
                  text-[#9CA3AF]
                "
              >
                Your trusted partner for transport and logistics
                solutions across Saudi Arabia and GCC.
              </p>
            </div>
          </Reveal>

          {/* =================================================
              QUICK LINKS
          ================================================= */}

          <div>
            <Reveal delay={80}>
              <h3
                className="
                  text-[17px]
                  font-semibold
                  text-white
                "
              >
                QUICK LINKS
              </h3>
            </Reveal>

            <div className="mt-6 flex flex-col gap-3">
              {quickLinks.map((link, index) => (
                <FooterLink
                  key={link.name}
                  href={link.href}
                  delay={150 + index * 60}
                >
                  {link.name}
                </FooterLink>
              ))}
            </div>
          </div>

          {/* =================================================
              OUR SERVICES
          ================================================= */}

          <div>
            <Reveal delay={160}>
              <h3
                className="
                  text-[17px]
                  font-semibold
                  text-white
                "
              >
                OUR SERVICES
              </h3>
            </Reveal>

            <div className="mt-6 flex flex-col gap-3">
              {ourServices.map((service, index) => (
                <FooterLink
                  key={service}
                  href="#services"
                  delay={230 + index * 60}
                >
                  {service}
                </FooterLink>
              ))}
            </div>
          </div>

          {/* =================================================
              GET IN TOUCH
          ================================================= */}

          <div>
            <Reveal delay={240}>
              <h3
                className="
                  text-[17px]
                  font-semibold
                  text-white
                "
              >
                GET IN TOUCH
              </h3>
            </Reveal>

            <div className="mt-6 flex flex-col gap-4">
              {/* LOCATION */}

              <Reveal delay={320}>
                <div className="group flex gap-4">
                  <MapPin
                    className="
                      size-5
                      shrink-0
                      text-[#9CA3AF]
                      transition-all
                      duration-300
                      group-hover:scale-110
                      group-hover:text-[#ed5a22]
                    "
                  />

                  <p
                    className="
                      text-[14px]
                      leading-6
                      text-[#9CA3AF]
                      transition-colors
                      duration-300
                      group-hover:text-white
                    "
                  >
                    Dammam, Kingdom of Saudi Arabia
                  </p>
                </div>
              </Reveal>

              {/* EMAIL */}

              <Reveal delay={380}>
                <a
                  href="mailto:info@emdadlogistic.com"
                  className="group flex gap-4"
                >
                  <Mail
                    className="
                      size-5
                      shrink-0
                      text-[#9CA3AF]
                      transition-all
                      duration-300
                      group-hover:scale-110
                      group-hover:text-[#ed5a22]
                    "
                  />

                  <p
                    className="
                      text-[14px]
                      leading-6
                      text-[#9CA3AF]
                      transition-colors
                      duration-300
                      group-hover:text-white
                    "
                  >
                    info@emdadlogistic.com
                  </p>
                </a>
              </Reveal>
                    <Reveal delay={380}>
                <a
                  href=""
                  className="group flex gap-4"
                >
                  <Phone
                    className="
                      size-5
                      shrink-0
                      text-[#9CA3AF]
                      transition-all
                      duration-300
                      group-hover:scale-110
                      group-hover:text-[#ed5a22]
                    "
                  />

                  <p
                    className="
                      text-[14px]
                      leading-6
                      text-[#9CA3AF]
                      transition-colors
                      duration-300
                      group-hover:text-white
                    "
                  >
                    0536062571 - 0544822476
                  </p>
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </footer>

      {/* =================================================
          FOOTER BOTTOM
      ================================================= */}

      <Reveal delay={100}>
        <div
          className="
            px-6
            pb-6

            sm:px-8

            lg:px-16
            lg:pb-10

            xl:px-25
          "
        >
          <div
            className="
              flex
              flex-col
              items-center
              justify-between
              gap-4

              lg:flex-row
            "
          >
            {/* COPYRIGHT */}

            <div>
              <p
                className="
                  text-center
                  text-[14px]
                  text-[#9CA3AF]

                  lg:text-left
                "
              >
                © 2026 EMDAD LOGISTICS. All Rights Reserved.
              </p>
            </div>

            {/* LEGAL LINKS */}

            <div
              className="
                flex
                items-center
                gap-4

                sm:gap-8
              "
            >
              <a
                href="#"
                className="
                  border-r
                  border-white/20
                  pr-4
                  text-[14px]
                  text-[#9CA3AF]
                  transition-colors
                  duration-300
                  hover:text-white

                  sm:pr-8
                "
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="
                  text-nowrap
                  text-[14px]
                  text-[#9CA3AF]
                  transition-colors
                  duration-300
                  hover:text-white
                "
              >
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </>
  );
};