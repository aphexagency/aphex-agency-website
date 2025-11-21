import CornerNav from "@/components/CornerNav";
import FloatingNav from "@/components/FloatingNav";

const Services = () => {
  const services = [
    {
      title: "Custom Website Development",
      description: "Tailored websites built from the ground up to match your unique business needs and brand identity.",
      features: ["Responsive Design", "Custom CMS", "E-commerce Integration", "Performance Optimization"]
    },
    {
      title: "Web Application Development",
      description: "Complex, scalable web applications with modern frameworks and robust backend systems.",
      features: ["React & Next.js", "API Development", "Database Design", "Cloud Deployment"]
    },
    {
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that prioritize user experience and drive conversions.",
      features: ["User Research", "Wireframing & Prototyping", "Visual Design", "Usability Testing"]
    },
    {
      title: "E-commerce Solutions",
      description: "Full-featured online stores with secure payment processing and inventory management.",
      features: ["Shopping Cart", "Payment Gateway", "Order Management", "Product Catalogs"]
    },
    {
      title: "Website Redesign",
      description: "Modernize your existing website with fresh design and improved functionality.",
      features: ["Brand Refresh", "SEO Improvement", "Mobile Optimization", "Content Migration"]
    },
    {
      title: "Maintenance & Support",
      description: "Ongoing technical support, security updates, and feature enhancements.",
      features: ["24/7 Monitoring", "Security Updates", "Bug Fixes", "Performance Tuning"]
    }
  ];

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
        <div className="max-w-6xl space-y-12">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-foreground/5 px-4 py-1 text-xs uppercase tracking-[0.4em] text-muted-foreground mix-blend-difference text-gray-100">
              Our Services
            </span>
            <h1 className="text-[clamp(48px,6vw,120px)] font-black uppercase leading-[0.85] mix-blend-difference text-white">
              Professional web development services
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground mix-blend-difference text-white max-w-2xl font-light">
              From concept to launch, we provide comprehensive web development services to help your business 
              thrive online. Our expert team delivers solutions that are beautiful, functional, and built to scale.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div 
                key={index}
                className="rounded-xl bg-black/80 border border-white/10 p-8 space-y-4 hover:bg-black/90 hover:border-white/20 transition-all duration-300"
              >
                <h3 className="text-xl font-bebas uppercase tracking-wide text-white">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400 font-light">
                  {service.description}
                </p>
                <ul className="space-y-2.5 text-sm text-gray-300 pt-4 border-t border-white/5 font-light">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span className="text-white/60">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-12 space-y-8">
            <h2 className="text-[clamp(32px,4vw,64px)] font-black uppercase leading-[0.9] text-white mix-blend-difference">
              Our Process
            </h2>
            <div className="grid gap-6 md:grid-cols-4">
              <div className="rounded-xl bg-black/80 border border-white/10 p-6 space-y-3 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                <div className="text-3xl font-bebas text-white/30">01</div>
                <h4 className="text-base font-bebas uppercase tracking-wide text-white">Discovery</h4>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  We learn about your business, goals, and target audience to create a strategic plan.
                </p>
              </div>
              <div className="rounded-xl bg-black/80 border border-white/10 p-6 space-y-3 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                <div className="text-3xl font-bebas text-white/30">02</div>
                <h4 className="text-base font-bebas uppercase tracking-wide text-white">Design</h4>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  Our designers create beautiful mockups and prototypes for your approval.
                </p>
              </div>
              <div className="rounded-xl bg-black/80 border border-white/10 p-6 space-y-3 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                <div className="text-3xl font-bebas text-white/30">03</div>
                <h4 className="text-base font-bebas uppercase tracking-wide text-white">Development</h4>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  We build your website using modern, scalable technology and best practices.
                </p>
              </div>
              <div className="rounded-xl bg-black/80 border border-white/10 p-6 space-y-3 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                <div className="text-3xl font-bebas text-white/30">04</div>
                <h4 className="text-base font-bebas uppercase tracking-wide text-white">Launch</h4>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  We deploy your site and provide ongoing support to ensure continued success.
                </p>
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
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ]}
      />
    </div>
  );
};

export default Services;

