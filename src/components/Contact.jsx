import React, { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Contact = () => {
  const formRef = useRef(null); 
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    if (!formRef.current) return;

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,       
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,       
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY     
      )
      .then(() => {
        setStatus(" Message sent successfully!");
        formRef.current.reset();
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setStatus(" Failed to send message. Please try again later.");
      })
      .finally(() => setSending(false));
  };

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center px-4 py-24 overflow-hidden">
      
      {/* Content */}
      <div className="relative z-20 max-w-6xl w-full">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center md:text-left"
        >
          <h1 className="bg-gradient-to-b from-slate-600 to-slate-900 bg-clip-text text-5xl sm:text-7xl font-bold tracking-tight text-transparent mb-4">
            Let's Connect.
          </h1>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl">
            Have a project in mind, or just want to say hi? I'm always open to discussing new opportunities, creative ideas, or visions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Info (Left Side) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900">Contact Information</h3>
              
              <a href="mailto:chaitanya02005@gmail.com" className="group flex items-start gap-4 p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-white/60 hover:bg-white/60 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer">
                <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl group-hover:scale-110 transition-transform">
                  <FiMail size={22} />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold">Email</h4>
                  <p className="text-slate-600 mt-1">chaitanya02005@gmail.com</p>
                </div>
              </a>

              <a href="https://wa.me/918978052568" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-white/60 hover:bg-white/60 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl group-hover:scale-110 transition-transform">
                  <FiPhone size={22} />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold">Phone</h4>
                  <p className="text-slate-600 mt-1">+91-8978052568</p>
                </div>
              </a>

              <div className="group flex items-start gap-4 p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-white/60 hover:bg-white/60 transition-all duration-300 shadow-sm hover:shadow-md">
                <div className="p-3 bg-rose-100 text-rose-600 rounded-xl group-hover:scale-110 transition-transform">
                  <FiMapPin size={22} />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold">Location</h4>
                  <p className="text-slate-600 mt-1">Bengaluru, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (Right Side) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <form ref={formRef} onSubmit={sendEmail} className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-3xl p-8 shadow-xl flex flex-col gap-6">
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  required
                  className="w-full rounded-xl bg-white/60 backdrop-blur-sm px-4 py-3 text-slate-900 placeholder-slate-400 border border-white/80 shadow-inner focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Your Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  className="w-full rounded-xl bg-white/60 backdrop-blur-sm px-4 py-3 text-slate-900 placeholder-slate-400 border border-white/80 shadow-inner focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Message</label>
                <textarea
                  name="message"
                  placeholder="How can I help you?"
                  required
                  rows={5}
                  className="w-full rounded-xl bg-white/60 backdrop-blur-sm px-4 py-3 text-slate-900 placeholder-slate-400 border border-white/80 shadow-inner focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-white transition-all resize-none"
                />
              </div>

              <div className="mt-2">
                <HoverBorderGradient
                  containerClassName="rounded-full w-full"
                  as="button"
                  type="submit"
                  disabled={sending}
                  className="bg-white text-slate-900 flex items-center justify-center space-x-2 px-8 py-3 w-full font-bold uppercase tracking-wide text-sm hover:scale-[1.02] active:scale-95 transition-transform shadow-md disabled:opacity-60"
                >
                  <span>{sending ? "Sending..." : "Send Message"}</span>
                </HoverBorderGradient>
              </div>

              {status && (
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-2 text-center font-medium ${status.includes("successfully") ? "text-emerald-600" : "text-rose-600"}`}
                >
                  {status}
                </motion.p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;