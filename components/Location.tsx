"use client";

import React, { useEffect, useRef, useState } from "react";
import { MoveRight, MapPin, Flag } from "lucide-react";

/* =====================================================
   TYPES
===================================================== */

type RevealDirection = "up" | "left" | "right" | "scale";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: RevealDirection;
};

/* =====================================================
   REVEAL
===================================================== */

const Reveal = ({
  children,
  delay = 0,
  className = "",
  direction = "up",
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

    return () => observer.disconnect();
  }, []);

  const hiddenClasses = {
    up: "opacity-0 translate-y-8",
    left: "opacity-0 -translate-x-8",
    right: "opacity-0 translate-x-8",
    scale: "opacity-0 scale-95",
  };

  return (
    <div
      ref={ref}
      className={`
        transition-all
        duration-700
        ease-out

        ${
          visible
            ? "opacity-100 translate-x-0 translate-y-0 scale-100"
            : hiddenClasses[direction]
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
   DATA
===================================================== */

const mainCities = [
  "Dammam",
  "Jeddah",
  "Jubail",
  "Rabigh",
  "Riyadh",
  "Yanbu",
];

const crossBorder = [
  {
    name: "UAE",
    color: "text-[#22C55E]",
  },
  {
    name: "Bahrain",
    color: "text-[#EF4444]",
  },
  {
    name: "Qatar",
    color: "text-[#C084FC]",
  },
  {
    name: "Kuwait",
    color: "text-[#16A34A]",
  },
  {
    name: "Oman",
    color: "text-[#F87171]",
  },
];

/* =====================================================
   LOCATION
===================================================== */

export const Location = () => {
  return (
    <section
      id="location"
      className="
        grid
        grid-cols-1

        gap-10

        px-6
        py-12

        sm:px-8

        lg:grid-cols-3
        lg:gap-8
        lg:px-16
        lg:py-16

        xl:px-25
      "
    >

      {/* =================================================
          LEFT CONTENT
      ================================================= */}

      <div className="flex flex-col gap-5 lg:gap-8">

        <Reveal direction="left">
          <p
            className="
              text-[#ed5a22]
              text-[13px]
              uppercase
              tracking-[5px]
            "
          >
            OUR REACH
          </p>
        </Reveal>

        <Reveal
          direction="left"
          delay={100}
        >
          <h2
            className="
              text-[26px]
              leading-8
              font-extrabold
              text-white

              lg:text-[36px]
              lg:leading-[50px]
            "
          >
            Nationwide Transport, Regional Connections
          </h2>
        </Reveal>

        <Reveal
          direction="left"
          delay={200}
        >
          <p
            className="
              text-[15px]
              leading-6
              text-[#D1D5DB]

              lg:text-[16px]
            "
          >
            We operate across all major cities in Saudi Arabia
            and provide cross-border logistics to GCC countries.
          </p>
        </Reveal>

        <Reveal
          direction="left"
          delay={300}
        >
          <a
            href="#contact"
            className="
              group
              flex
              w-fit
              items-center
              gap-2

              bg-[#ed5a22]

              px-4
              py-2

              text-white

              transition-all
              duration-300

              hover:-translate-y-0.5
              hover:bg-[#d94f1a]
              hover:shadow-lg
              hover:shadow-[#ed5a22]/30
            "
          >
            <span className="font-semibold uppercase">
              View All Locations
            </span>

            <MoveRight
              className="
                transition-transform
                duration-300

                group-hover:translate-x-1
              "
            />
          </a>
        </Reveal>

      </div>

      {/* =================================================
          MAP
      ================================================= */}

      <Reveal
        direction="scale"
        delay={150}
        className="
          flex
          items-center
          justify-center
        "
      >
        <img
          src="/images/map.png"
          alt="EMDAD Logistics service locations"
          className="
            w-full
            max-w-[350px]

            lg:max-w-[420px]

            animate-[map-float_6s_ease-in-out_infinite]
          "
        />
      </Reveal>

      {/* =================================================
          NETWORK
      ================================================= */}

      <div>

        <Reveal direction="right">
          <p
            className="
              text-[#ed5a22]
              text-[13px]
              uppercase
              tracking-[5px]
            "
          >
            OUR NETWORK
          </p>
        </Reveal>

        {/* Saudi Arabia */}

        <Reveal
          direction="right"
          delay={100}
        >
          <h3
            className="
              mt-5
              text-[17px]
              font-semibold
              text-white
            "
          >
            Main Cities in Saudi Arabia
          </h3>
        </Reveal>

        <div
          className="
            mt-5
            grid
            grid-cols-2
            gap-3
          "
        >
          {mainCities.map((city, index) => (
            <Reveal
              key={city}
              direction="right"
              delay={150 + index * 60}
            >
              <div className="group flex items-center gap-3">

                <MapPin
                  className="
                    text-[#ed5a22]

                    transition-all
                    duration-300

                    group-hover:-translate-y-0.5
                    group-hover:scale-125
                  "
                />

                <span
                  className="
                    text-[14px]
                    text-[#D1D5DB]

                    transition-colors
                    duration-300

                    group-hover:text-white
                  "
                >
                  {city}
                </span>

              </div>
            </Reveal>
          ))}
        </div>

        {/* GCC */}

        <Reveal
          direction="right"
          delay={500}
        >
          <h3
            className="
              mt-8
              text-[17px]
              font-semibold
              text-white
            "
          >
            Cross Border Connections
          </h3>
        </Reveal>

        <div
          className="
            mt-5
            grid
            grid-cols-2
            gap-3
          "
        >
          {crossBorder.map((country, index) => (
            <Reveal
              key={country.name}
              direction="right"
              delay={550 + index * 60}
            >
              <div className="group flex items-center gap-3">

                <Flag
                  className={`
                    ${country.color}

                    transition-all
                    duration-300

                    group-hover:scale-125
                    group-hover:rotate-6
                  `}
                />

                <span
                  className="
                    text-[14px]
                    text-[#D1D5DB]

                    transition-colors
                    duration-300

                    group-hover:text-white
                  "
                >
                  {country.name}
                </span>

              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};