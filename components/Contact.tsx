"use client";
import { User, MoveRight, Mail, PhoneCall, Lock, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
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
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  //form validate
  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Please enter your name");
      return false;
    }

    if (!formData.email.trim()) {
      toast.error("Please enter your email");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return false;
    }

    if (!formData.phone.trim()) {
      toast.error("Please enter your phone number");
      return false;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      toast.error("Please enter a valid 10-digit phone number");
      return false;
    }

    if (!formData.message.trim()) {
      toast.error("Please tell us about your requirements");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      toast.success("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error(error);

      toast.error(
        error instanceof Error ? error.message : "Failed to send message"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="lg:px-25 lg:py-16" id="form">
      <style>{`
        @keyframes card-glow {
          0%, 100% { box-shadow: 0 0 0 rgba(255,255,255,0); }
          50% { box-shadow: 0 0 40px rgba(255,255,255,0.15); }
        }
        .contact-input {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .contact-input:focus {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.2);
        }
        .contact-icon {
          transition: color 0.25s ease, transform 0.25s ease;
        }
        .contact-input:focus ~ .contact-icon,
        .relative:has(.contact-input:focus) .contact-icon {
          color: #ed5a22;
          transform: translateY(-50%) scale(1.1);
        }
      `}</style>

      <Reveal>
        <div
          className="bg-[#ed5a22] rounded-xl border border-white lg:p-15 p-8 transition-shadow duration-500"
          style={{ animation: "card-glow 5s ease-in-out infinite" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[30%_70%]">
            <div>
              <Reveal delay={100}>
                <h2 className="lg:text-[36px] lg:leading-[50px] font-extrabold text-white text-[25px] leading[25px] ">
                  Request a Quote
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-[#D1D5DB] text-[16px] mt-5">
                  Tell us about your logistics needs and we'll get back to you
                  with the best solution.
                </p>
              </Reveal>
            </div>
            <div>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                  <Reveal delay={150}>
                    <div className="relative">
                      <User className="contact-icon absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-600" />
                      <input
                        type="text"
                        placeholder=" Full Name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            name: e.target.value,
                          });
                        }}
                        className="contact-input w-full rounded-sm bg-white p-3 pl-10 placeholder-gray-600 outline-none"
                      />
                    </div>
                  </Reveal>

                  <Reveal delay={220}>
                    <div className="relative">
                      <Mail className="contact-icon absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-600" />
                      <input
                        type="mail"
                        placeholder="Email Address"
                        value={formData.email}
                        className="contact-input w-full rounded-sm bg-white p-3 pl-10 placeholder-gray-600 outline-none"
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            email: e.target.value,
                          });
                        }}
                      />
                    </div>
                  </Reveal>

                  <Reveal delay={290}>
                    <div className="relative">
                      <PhoneCall className="contact-icon absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-600" />
                      <input
                        type="text"
                        placeholder=" Phone Number"
                        value={formData.phone}
                        className="contact-input w-full rounded-sm bg-white p-3 pl-10 placeholder-gray-600 outline-none"
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            phone: e.target.value,
                          });
                        }}
                      />
                    </div>
                  </Reveal>
                </div>

                <Reveal delay={360}>
                  <div className="lg:mt-8 mt-4">
                    <div className="relative">
                      <textarea
                        name="text"
                        placeholder="Tell us about your requirements"
                        id=""
                        value={formData.message}
                        rows={8}
                        className="contact-input w-full rounded-sm bg-white p-3 placeholder-gray-600 outline-none"
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            message: e.target.value,
                          });
                        }}
                      ></textarea>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={430}>
                  <div className="grid grid-cols lg:grid-cols-2 lg:justify-between lg:mt-8 items-center justify-center mt-4">
                    <div className="flex gap-3">
                      <Lock className="text-white" />
                      <p className="text-white">
                        Your information is safe and will never be shared.
                      </p>
                    </div>
                    <div className="flex lg:justify-end justify-center mt-2 lg:mt-0">
                      <button
                        className="group bg-black text-white flex py-2 px-4 gap-2 rounded-sm transition-all duration-300 hover:bg-gray-900 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/40 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                        disabled={loading}
                      >
                        <p className="uppercase font-semibold">
                          {loading ? "Sending..." : "Request Quote"}
                        </p>
                        {loading ? (
                          <Loader2 className="animate-spin" />
                        ) : (
                          <MoveRight className="transition-transform duration-300 group-hover:translate-x-1" />
                        )}
                      </button>
                    </div>
                  </div>
                </Reveal>
              </form>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};