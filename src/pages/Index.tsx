import CornerNav from "@/components/CornerNav";
import FloatingNav from "@/components/FloatingNav";

const Index = () => {
  return (
    <div className="relative min-h-screen text-foreground">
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

      <section id="home" className="relative z-10 px-[8vw] pb-[12vh] pt-[16vh] text-foreground">
        <div className="flex max-w-6xl flex-col items-start justify-center gap-12 md:flex-row md:items-center">
          <div className="max-w-xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-foreground/5 px-4 py-1 text-xs uppercase tracking-[0.4em] text-muted-foreground mix-blend-difference text-gray-100">
              Welcome
            </span>
            <h1 className="text-[clamp(48px,6vw,120px)] font-black uppercase leading-[0.85] mix-blend-difference text-white">
              Crafting websites that elevate your brand
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground mix-blend-difference text-white font-light">
              We design and develop stunning, high-performance websites that drive results. From custom web applications 
              to e-commerce platforms, we bring your digital vision to life with precision and creativity.
            </p>
            <div className="flex flex-wrap gap-4 text-xs uppercase tracking-wide text-muted-foreground">
              <span className="mix-blend-difference text-gray-300">Web Development</span>
              <span className="mix-blend-difference text-gray-300">UI/UX Design</span>
              <span className="mix-blend-difference text-gray-300">E-commerce</span>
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

      <section id="services" className="relative z-10 px-[8vw] py-[12vh] text-muted-foreground">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-lg space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-foreground/70 mix-blend-difference text-gray-300">Services</p>
            <h2 className="text-[clamp(32px,4vw,64px)] font-black uppercase leading-[0.9] text-foreground mix-blend-difference text-white">
              Comprehensive web solutions for your business
            </h2>
            <p className="mix-blend-difference text-gray-200 font-light">
              From initial concept to launch and beyond, we provide full-service web development tailored to your needs. 
              Our team specializes in creating responsive, user-friendly websites that convert visitors into customers 
              and help your business grow.
            </p>
          </div>

          <ul className="grid gap-4 text-sm uppercase tracking-wide md:w-1/2 font-light">
            <li className="rounded-xl bg-black/80 border border-white/10 px-6 py-4 text-white hover:bg-black/90 hover:border-white/20 transition-all duration-300">
              Custom Website Development
            </li>
            <li className="rounded-xl bg-black/80 border border-white/10 px-6 py-4 text-white hover:bg-black/90 hover:border-white/20 transition-all duration-300">
              Web Application Development
            </li>
            <li className="rounded-xl bg-black/80 border border-white/10 px-6 py-4 text-white hover:bg-black/90 hover:border-white/20 transition-all duration-300">
              E-commerce Solutions
            </li>
            <li className="rounded-xl bg-black/80 border border-white/10 px-6 py-4 text-white hover:bg-black/90 hover:border-white/20 transition-all duration-300">
              UI/UX Design & Branding
            </li>
          </ul>
        </div>
      </section>

      <section id="contact" className="relative z-10 px-[8vw] pb-[16vh]">
        <div className="rounded-xl bg-black/90 border border-white/10">
          <div className="grid gap-8 px-10 py-12 md:grid-cols-[3fr_2fr] md:gap-12 md:px-16 md:py-16">
            <div className="space-y-5">
              <p className="text-xs uppercase tracking-[0.4em] text-gray-500">Contact</p>
              <h2 className="text-[clamp(32px,4vw,64px)] font-black uppercase leading-[0.9] text-white">
                Ready to start your project?
              </h2>
              <p className="text-sm leading-relaxed text-gray-400 font-light">
                Whether you need a new website, a complete redesign, or a custom web application, 
                we&apos;re here to help. Get in touch and let&apos;s discuss how we can bring your 
                vision to life. Our team will respond within 24 hours.
              </p>
            </div>

            <div className="space-y-4 text-sm uppercase tracking-wide">
              <a href="mailto:Tom@aphex-agency.com" className="block rounded-full bg-white text-black px-6 py-3 text-center transition hover:bg-white/90 font-medium">
                Tom@aphex-agency.com
              </a>
              <a href="/contact" className="block rounded-full border border-white/20 px-6 py-3 text-center text-white transition-all duration-300 hover:bg-white/15 hover:border-white/40 font-medium">
                Get Started
              </a>
              <p className="text-xs normal-case tracking-normal text-gray-500 font-light">
                Based in Gold Coast, Australia · Working globally · New business & partnerships welcome.
              </p>
            </div>
          </div>
        </div>
      </section>
  
      <FloatingNav
        items={[
          { label: "About", href: "/about" },
          { label: "Services", href: "/services" },
          { label: "Contact", href: "/contact" },
        ]}
      />
    </div>
  );
};

export default Index;
