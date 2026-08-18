"use client";
import { Truck, FileText, Tractor, ArchiveRestore, MoveRight  } from "lucide-react";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;

    if (!section || !video) return;

    const setupVideo = () => {
      gsap.to(video, {
        currentTime: video.duration,

        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2000",
          scrub: true,
          pin: true,
        },
      });
    };

    if (video.readyState >= 1) {
      setupVideo();
    } else {
      video.addEventListener("loadedmetadata", setupVideo);
    }

    return () => {
      video.removeEventListener("loadedmetadata", setupVideo);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
  return (
    <>
      <section
        className="relative min-h-screen overflow-hidden"
        ref={sectionRef} id="hero"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Hero content */}
        <div className="absolute inset-0 bg-[linear-gradient(89.89deg,#000000_0.1%,#000000_10.88%,#000000_20.92%,rgba(0,0,0,0.5)_72.41%,rgba(0,0,0,0)_92.9%)] lg:px-25 px-5 h-full w-full flex items-center justify-start">
          <div className="max-w-3xl flex flex-col lg:gap-4">
            <p className="text-[#ed5a22] text-capitalize tracking-[5px] text-[12px] lg:text-[20px]">
              MOVING YOUR BUSINESS FORWARD
            </p>
            <h1 className="text-white font-semibold lg:text-[60px] lg:leading-[60px] font-extrabold text-[25px] leading-[25px]">
              Reliable Logistics Across{" "}
              <span className="text-[#ed5a22] ">Saudi Arabia</span> &{" "}
              <span className="text-[#ed5a22] ">GCC Countries</span>
            </h1>
            <p className="lg:text-[18px]  text-[14px] text-[#D1D5DB] font-light tracking-[1px] mt-2">
              Comprehensive transport and logistics solutions with a commitment
              to safety, timeliness and excellence.
            </p>
            <div className="flex text-white mt-3 lg:gap-10 flex-wrap justify-start gap-5">
              <div className="flex flex-col lg:justify-center items-center gap-1">
                <div>
                  <div className="flex justify-center items-center  border border-solid p-3 rounded-xl">
                    <Truck />
                  </div>
                </div>

                <p className="text-sm text-[#D1D5DB] capitalize  text-[14px]">
                  Road Transport
                </p>
              </div>
              <div className="flex flex-col justify-center items-center gap-1">
                <div>
                  <div className="flex justify-center items-center  border border-solid p-3 rounded-xl">
                    <FileText />
                  </div>
                </div>

                <p className="text-sm text-[#D1D5DB] capitalize  text-[14px]">
                  Customs Clearance
                </p>
              </div>
              <div className="flex flex-col justify-center items-center gap-1">
                <div>
                  <div className="flex justify-center items-center  border border-solid p-3 rounded-xl">
                    <Tractor />
                  </div>
                </div>

                <p className="text-sm text-[#D1D5DB] capitalize  text-[14px]">
                  Heavy Equipment
                </p>
              </div>
              <div className="flex flex-col justify-center items-center gap-1">
                <div>
                  <div className="flex justify-center items-center  border border-solid p-3 rounded-xl">
                    <ArchiveRestore />
                  </div>
                </div>

                <p className="text-sm text-[#D1D5DB] capitalize text-[14px]">
                  Cross Border Logistics
                </p>
              </div>
            </div>
            <div className="flex lg:gap-10 mt-5 flex-wrap gap-3 ">
               <a href="#form">
                           <button
                             className="group relative isolate flex items-center gap-2 rounded-md
                                        bg-[#ed5a22] lg:py-2 lg:px-4 text-white overflow-visible p-2
                                        transition-transform duration-300 hover:-translate-y-0.5
                                        hover:shadow-[0_8px_24px_rgba(237,90,34,0.35)]
                                        before:content-[''] before:absolute before:inset-0 before:-z-10
                                        before:rounded-[inherit] before:p-[2px]
                                        before:[--angle:0deg]
                                        before:[background:conic-gradient(from_var(--angle),transparent_0%,#ffffff_8%,#ed5a22_18%,transparent_28%)]
                                        before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]
                                        before:[mask-composite:exclude]
                                        before:[-webkit-mask-composite:xor]
                                        before:animate-[border-beam-spin_2.8s_linear_infinite]
                                        before:pointer-events-none w-40 "
                           >
                             <p className="uppercase font-semibold text-nowrap">Request Quote</p>
                             <MoveRight className="transition-transform duration-300 group-hover:translate-x-1" />
                           </button>
                         </a>
                <a href="#contact">
                     <button className="bg-transparent border  text-white flex lg:py-2 lg:px-4  gap-2 w-40 p-2  rounded-md">
                    <p className="uppercase text-nowrap">CONTACT US</p> < MoveRight /></button>
                </a>
                   
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
