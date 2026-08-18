"use client";

import React, { useEffect, useRef, useState } from "react";

/* =====================================================
   REVEAL COMPONENT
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

    return () => observer.disconnect();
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
            : "translate-y-10 opacity-0"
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
   SERVICES DATA
===================================================== */

const services = [
  {
    img: "/images/sw1.png",
    title: "Road Transport",
    desc: "Fleet beds, lowbed, reefer facilities trucks for all types of cargo.",
  },
  {
    img: "/images/sw2.png",
    title: "Heavy Equipment Transportation",
    desc: "Safe transportation of all bulk and machinery materials for various industries.",
  },
  {
    img: "/images/sw3.png",
    title: "Fleet & Lowbed Services",
    desc: "Lowbed trailers for heavy and oversized equipment mobilization.",
  },
  {
    img: "/images/sw4.png",
    title: "Reefer Transportation",
    desc: "Temperature controlled truck for perishable and sensitive goods.",
  },
  {
    img: "/images/sw5.png",
    title: "Dump Truck Services",
    desc: "Mobilization of materials via dump trucks for construction and industrial projects.",
  },
  {
    img: "/images/s6.png",
    title: "Customs Clearance",
    desc: "Air, sea and border customs clearance with complete documentation support.",
  },
];

/* =====================================================
   SERVICE CARD
===================================================== */

type ServiceCardProps = {
  service: (typeof services)[number];
  index: number;
};

const ServiceCard = ({
  service,
  index,
}: ServiceCardProps) => {
  /* =====================================================
     MOBILE FLIP STATE
  ===================================================== */

  const [flipped, setFlipped] = useState(false);

  /* =====================================================
     HANDLE CARD TAP
  ===================================================== */

  const handleCardClick = () => {
    setFlipped((prev) => !prev);
  };

  return (
    <Reveal delay={index * 100}>
      <div
        className="
          group
          h-[220px]
          w-full
          cursor-pointer
          [perspective:1200px]

          lg:h-64
        "
        onClick={handleCardClick}
      >
        {/* =================================================
            CARD
        ================================================= */}

        <div
          className={`
            relative
            h-full
            w-full
            rounded-xl

            [transform-style:preserve-3d]

            transition-transform
            duration-700
            ease-out

            /* DESKTOP HOVER */
            lg:group-hover:[transform:rotateY(180deg)]

            /* MOBILE TAP */
            ${
              flipped
                ? "[transform:rotateY(180deg)]"
                : ""
            }
          `}
        >
          {/* =================================================
              FRONT
          ================================================= */}

          <div
            className="
              absolute
              inset-0

              flex
              flex-col
              justify-center
              gap-3

              rounded-xl

              bg-[#ed5a22]

              p-6

              [backface-visibility:hidden]

              shadow-lg
              shadow-black/10

              lg:p-10
            "
          >
            {/* ICON */}

            <div
              className="
                transition-transform
                duration-500

                lg:group-hover:scale-110
              "
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-12"
              />
            </div>

            {/* TITLE */}

            <h3 className="text-[17px] font-semibold text-white">
              {service.title}
            </h3>
          </div>

          {/* =================================================
              BACK
          ================================================= */}

          <div
            className="
              absolute
              inset-0

              flex
              flex-col
              justify-center
              gap-3

              rounded-xl

              border-2
              border-[#ed5a22]

              bg-[#0B1326]

              p-6

              [backface-visibility:hidden]

              [transform:rotateY(180deg)]

              shadow-lg
              shadow-black/30

              lg:p-10
            "
          >
            {/* TITLE */}

            <h3 className="text-[17px] font-semibold text-[#ed5a22]">
              {service.title}
            </h3>

            {/* DESCRIPTION */}

            <p className="text-[14px] leading-6 text-[#D1D5DB]">
              {service.desc}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

/* =====================================================
   SERVICES SECTION
===================================================== */

export const Services = () => {
  return (
    <section
      id="services"
      className="
        px-6
        py-12

        sm:px-8

        lg:px-16
        lg:py-16

        xl:px-25
      "
    >
      {/* =================================================
          SECTION LABEL
      ================================================= */}

      <Reveal>
        <p
          className="
            text-center
            text-[#ed5a22]

            uppercase
            tracking-[5px]
            text-[13px]
          "
        >
          OUR SERVICES
        </p>
      </Reveal>

      {/* =================================================
          HEADING
      ================================================= */}

      <Reveal delay={100}>
        <h2
          className="
            mt-4

            text-center
            text-[26px]
            leading-8
            font-extrabold
            text-white

            sm:text-[30px]

            lg:mt-8
            lg:text-[36px]
            lg:leading-[50px]
          "
        >
          Comprehensive Logistics Solutions
        </h2>
      </Reveal>

      {/* =================================================
          SERVICE GRID
      ================================================= */}

      <div
        className="
          mt-8

          grid
          grid-cols-1
          gap-6

          md:grid-cols-2

          lg:grid-cols-3
          lg:gap-8
        "
      >
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};