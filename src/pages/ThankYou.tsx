import { useEffect } from "react";
import { Link } from "react-router-dom";
import CornerNav from "@/components/CornerNav";

const ThankYou = () => {
  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen text-foreground bg-black flex items-center justify-center">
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

      <section className="relative z-10 px-[8vw] py-[16vh] text-center max-w-3xl mx-auto">
        <div className="rounded-xl bg-black/90 border border-white/10 p-12 md:p-16 space-y-8">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="rounded-full bg-white/10 border border-white/20 p-6">
              <svg 
                className="w-16 h-16 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M5 13l4 4L19 7" 
                />
              </svg>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-4">
            <h1 className="text-[clamp(32px,5vw,64px)] font-bebas uppercase leading-[0.9] text-white">
              Thank You!
            </h1>
            <p className="text-lg text-gray-300 font-light leading-relaxed">
              Your message has been successfully submitted.
            </p>
            <p className="text-base text-gray-400 font-light leading-relaxed">
              We've received your inquiry and will get back to you within 24 hours. 
              Check your email for a confirmation from us at{" "}
              <span className="text-white">Tom@aphex-agency.com</span>
            </p>
          </div>

          {/* Info Box */}
          <div className="rounded-lg bg-white/5 border border-white/10 p-6 space-y-3 text-left">
            <h3 className="text-lg font-bebas uppercase tracking-wide text-white">What's Next?</h3>
            <ul className="space-y-2 text-sm text-gray-400 font-light">
              <li className="flex items-start gap-3">
                <span className="text-white mt-1">1.</span>
                <span>We'll review your project details and requirements</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-white mt-1">2.</span>
                <span>Our team will reach out to discuss your vision</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-white mt-1">3.</span>
                <span>We'll provide a detailed proposal and timeline</span>
              </li>
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link 
              to="/" 
              className="flex-1 px-6 py-3 rounded-full bg-white text-black text-sm uppercase tracking-wide font-medium hover:bg-white/90 transition-all duration-300"
            >
              Back to Home
            </Link>
            <Link 
              to="/services" 
              className="flex-1 px-6 py-3 rounded-full border border-white/20 text-white text-sm uppercase tracking-wide font-medium hover:bg-white/15 hover:border-white/40 transition-all duration-300"
            >
              View Services
            </Link>
          </div>

          {/* Additional Contact Info */}
          <div className="pt-6 border-t border-white/10">
            <p className="text-xs text-gray-500 font-light">
              Need immediate assistance? Call us at{" "}
              <a href="tel:+61421801800" className="text-gray-300 hover:text-white transition">
                +61 421 801 800
              </a>
            </p>
          </div>
        </div>
      </section>

      <CornerNav
        topLeft="APHEX AGENCY"
        topRight="SERVICES"
        bottomLeft="CONTACT"
        bottomRight="ABOUT"
      />
    </div>
  );
};

export default ThankYou;

