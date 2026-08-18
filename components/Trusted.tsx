import React from 'react'

const logos = [
  "/images/b1.png",
  "/images/b2.png",
  "/images/b3.png",
  "/images/b4.png",
  "/images/b5.png",
  "/images/b6.png",
  "/images/b7.png",
]

export const Trusted = () => {
  return (
    <>
      <section className='lg:py-16 py-10'>
        <style>{`
          @keyframes marquee-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>

        <p
          className="
            flex items-center gap-3 justify-center
            before:block
            before:h-px
            before:w-16
            before:bg-white
            before:content-['']
            after:block
            after:h-px
            after:w-16
            after:bg-white
            after:content-['']
            text-center
            lg:tracking-[5px]
            text-[#9CA3AF]
            uppercase
            tracking-[2px]
          "
        >
          TRUSTED BY LEADING INDUSTRIES
        </p>

        <div className='bg-[#ed5a22] lg:p-8 mt-5 overflow-hidden p-3'>
          <div className="flex w-max animate-[marquee-scroll_18s_linear_infinite] hover:[animation-play-state:paused]">
            {/* first set */}
            <div className='flex gap-7 shrink-0 items-center pr-7'>
              {logos.map((src, i) => (
                <img key={`a-${i}`} src={src} alt="" className=" object-contain" />
              ))}
            </div>
            {/* duplicate set for seamless loop */}
            <div className='flex gap-7 shrink-0 items-center pr-7'>
              {logos.map((src, i) => (
                <img key={`b-${i}`} src={src} alt="" className=" object-contain" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}