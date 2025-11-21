import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CornerNav from "@/components/CornerNav";
import FloatingNav from "@/components/FloatingNav";

const Contact = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xldzkzyn", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        // Redirect to our custom thank you page
        navigate("/thank-you");
      } else {
        alert("Oops! There was a problem submitting your form. Please try again.");
        setIsSubmitting(false);
      }
    } catch (error) {
      alert("Oops! There was a problem submitting your form. Please try again.");
      setIsSubmitting(false);
    }
  };
  return (
    <div className="relative min-h-screen text-foreground bg-black">
      <video
        className="pointer-events-none fixed inset-0 -z-40 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/bg-poster.jpg"
      >
        <source src="/bg.webm" type="video/webm" />
        <source src="/bg.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none fixed inset-0 -z-30 bg-gradient-to-t from-background/60 via-background/35 to-transparent" />
      <div className="pointer-events-none fixed inset-0 -z-20 bg-black/35" />

      <section className="relative z-10 px-[8vw] pb-[12vh] pt-[16vh] text-foreground">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-6 mb-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-foreground/5 px-4 py-1 text-xs uppercase tracking-[0.4em] text-muted-foreground mix-blend-difference text-gray-100">
              Get In Touch
            </span>
            <h1 className="text-[clamp(48px,6vw,120px)] font-black uppercase leading-[0.85] mix-blend-difference text-white">
              Let&apos;s build something amazing together
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground mix-blend-difference text-white max-w-2xl font-light">
              Ready to start your next web project? Get in touch with our team and let&apos;s discuss how we 
              can help bring your vision to life.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-black/90 border border-white/10 p-8 md:p-10 space-y-6">
              <h2 className="text-3xl font-bebas uppercase text-white">Send us a message</h2>
              <form 
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wide text-gray-500">Name</label>
                  <input 
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wide text-gray-500">Email</label>
                  <input 
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition font-light"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wide text-gray-500">Phone</label>
                  <input 
                    type="tel"
                    name="phone"
                    pattern="[0-9+\s\-\(\)]*"
                    title="Please enter a valid phone number (numbers, spaces, +, -, and parentheses only)"
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition font-light"
                    placeholder="+61 421 801 800"
                    onKeyPress={(e) => {
                      // Allow only numbers, +, -, spaces, and parentheses
                      const allowedChars = /[0-9+\-\s\(\)]/;
                      if (!allowedChars.test(e.key)) {
                        e.preventDefault();
                      }
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wide text-gray-500">Project Details</label>
                  <textarea 
                    rows={4}
                    name="message"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition resize-none font-light"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 rounded-full bg-white text-black text-sm uppercase tracking-wide font-medium hover:bg-white/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl bg-black/80 border border-white/10 p-8 space-y-4 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                <h3 className="text-xl font-bebas uppercase tracking-wide text-white">Contact Information</h3>
                <div className="space-y-3 text-sm">
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wide text-gray-500">Email</p>
                    <a href="mailto:Tom@aphex-agency.com" className="text-gray-300 hover:text-white transition font-light">
                      Tom@aphex-agency.com
                    </a>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wide text-gray-500">Phone</p>
                    <a href="tel:+61421801800" className="text-gray-300 hover:text-white transition font-light">
                      +61 421 801 800
                    </a>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wide text-gray-500">Location</p>
                    <p className="text-gray-300 font-light">
                      Gold Coast, Australia<br />
                      Working globally
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-black/80 border border-white/10 p-8 space-y-4 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                <h3 className="text-xl font-bebas uppercase tracking-wide text-white">Business Hours</h3>
                <div className="space-y-2 text-sm font-light">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Monday - Friday</span>
                    <span className="text-gray-300">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Saturday</span>
                    <span className="text-gray-300">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Sunday</span>
                    <span className="text-gray-300">Closed</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 pt-2 font-light">
                  Response time: Within 24 hours
                </p>
              </div>

              <div className="rounded-xl bg-black/80 border border-white/10 p-8 space-y-4 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                <h3 className="text-xl font-bebas uppercase tracking-wide text-white">Get Started</h3>
                <div className="space-y-3 text-sm font-light text-gray-400 leading-relaxed">
                  <p>
                    Fill out the form and we'll get back to you within 24 hours to discuss your project requirements and next steps.
                  </p>
                  <div className="pt-2 space-y-2 text-xs text-gray-500">
                    <p>✓ Free initial consultation</p>
                    <p>✓ No obligation quote</p>
                    <p>✓ Fast response time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CornerNav
        topLeft="APHEX AGENCY"
        topRight="SERVICES"
        bottomLeft="CONTACT"
        bottomRight="ABOUT"
      />

      <FloatingNav
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "About", href: "/about" },
        ]}
      />
    </div>
  );
};

export default Contact;

