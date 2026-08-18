"use client"
import React, { useEffect, useRef, useState } from "react";
import { PackageOpen, MapPin, Globe, ShieldCheck } from 'lucide-react';

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};
type CountUpProps = {
  end: number;
  suffix?: string;
  duration?: number;
};

// Reveals children with a fade+slide-up when they scroll into view
const Reveal = ({ children, delay = 0, className = "" }:RevealProps) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Animates a number counting up from 0 to target when in view
const CountUp = ({ end, suffix = "", duration = 1500 }:CountUpProps) => {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(animate);
            else setCount(end);
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <p ref={ref} className="text-[#ed5a22] font-extrabold text-[30px]">
      {count.toLocaleString()}{suffix}
    </p>
  );
};

const features = [
  { img: "/images/s1.png", title: "Modern Fleet", desc: "Well maintained & fully equipped" },
  { img: "/images/s2.png", title: "Experienced Team", desc: "Skilled professionals you can trust" },
  { img: "/images/s3.png", title: "Timely Delivery", desc: "On-time, every time, anywhere" },
  { img: "/images/s4.png", title: "Safety First", desc: "Committed to safety and compliance" },
];

const stats = [
  { icon: PackageOpen, end: 5000, suffix: "+", label: "Successful Deliveries" },
  { icon: MapPin, end: 15, suffix: "+", label: "Cities in KSA" },
  { icon: Globe, end: 8, suffix: "", label: "GCC Countries" },
  { icon: ShieldCheck, end: 100, suffix: "%", label: "Safe Transportation" },
];

export const About = () => {
  return (
    <>
      <section id="about" className="lg:py-16  lg:px-25 p-8 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center justify-center gap-5">
          <Reveal className="flex justify-center">
            <img src="/images/about.png" alt="" />
          </Reveal>

          <div>
            <div className="flex flex-col lg:gap-8 gap-2 max-w-3xl">
              <Reveal delay={0}>
                <p className="text-[#ed5a22] text-capitalize tracking-[5px]">
                  ABOUT EMDAD LOGISTICS
                </p>
              </Reveal>

              <Reveal delay={100}>
                <h2 className="lg:text-[36px] lg:leading-[50px] font-extrabold text-white text-[25px] leading-[25px] ">
                  Delivering Dependable Logistics Solutions
                </h2>
              </Reveal>

              <Reveal delay={200}>
                <p className="text-[#D1D5DB] text-[16px]">
                  Based in Dammam, we provide end-to-end logistics and transport
                  solutions across Saudi Arabia and GCC countries. Our modern
                  fleet, experienced team and customer-first approach make us the
                  trusted partner for leading businesses.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {features.map((f, i) => (
                  <Reveal key={f.title} delay={250 + i * 100}>
                    <div className="card flex flex-col gap-2 transition-transform duration-300 hover:-translate-y-1">
                      <div>
                        <img src={f.img} alt="" />
                      </div>
                      <p className="text-white text-[17px] font-semibold">
                        {f.title}
                      </p>
                      <p className="text-[#9CA3AF]">
                        {f.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white lg:py-16 lg:px-25 p-8 ">
        <div className="grid lg:grid-cols-4 gap-2 grid-cols justify-center items-start">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.label} delay={i * 120}>
                <div
                  className={`flex gap-3 items-center justify-center transition-transform duration-300 hover:-translate-y-1 ${
                    i !== stats.length - 1 ? "border-r" : ""
                  }`}
                >
                  <Icon className="size-10 text-[#ed5a22]" />
                  <div className="text-black">
                    <CountUp end={s.end} suffix={s.suffix} />
                    <p className="text-[12px]">{s.label}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
};