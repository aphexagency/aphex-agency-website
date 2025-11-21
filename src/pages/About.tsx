import CornerNav from "@/components/CornerNav";
import FloatingNav from "@/components/FloatingNav";

const About = () => {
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
        <div className="max-w-4xl space-y-12">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-foreground/5 px-4 py-1 text-xs uppercase tracking-[0.4em] text-muted-foreground mix-blend-difference text-gray-100">
              About Us
            </span>
            <h1 className="text-[clamp(48px,6vw,120px)] font-black uppercase leading-[0.85] mix-blend-difference text-white">
              Building exceptional digital experiences
            </h1>
          </div>

          <div className="space-y-8 text-base leading-relaxed text-muted-foreground mix-blend-difference text-white">
            <p className="font-light">
              APHEX Agency is a premier website development agency specializing in creating high-performance, 
              visually stunning web applications for modern businesses. We combine cutting-edge technology with 
              thoughtful design to deliver digital solutions that drive real results.
            </p>
            
            <p className="font-light">
              Our team of expert developers, designers, and strategists work collaboratively to transform your 
              vision into reality. From sleek corporate websites to complex web applications, we craft digital 
              experiences that engage users and elevate your brand.
            </p>

            <div className="grid gap-8 pt-8 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="text-2xl font-bebas uppercase tracking-wide text-white">Our Approach</h3>
                <p className="text-sm leading-relaxed text-gray-200 font-light">
                  We believe in building partnerships, not just websites. Every project starts with understanding 
                  your business goals and target audience. We then craft custom solutions that are scalable, 
                  maintainable, and designed to grow with your business.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bebas uppercase tracking-wide text-white">Why Choose Us</h3>
                <ul className="space-y-2 text-sm text-gray-200 font-light">
                  <li>• 10+ years of web development expertise</li>
                  <li>• Modern technology stack (React, Node.js, Next.js)</li>
                  <li>• Responsive design for all devices</li>
                  <li>• SEO optimization built-in</li>
                  <li>• Ongoing support and maintenance</li>
                  <li>• Fast turnaround times</li>
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <h3 className="text-2xl font-bebas uppercase tracking-wide text-white mb-4">Our Values</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl bg-black/80 border border-white/10 p-6 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                  <h4 className="text-lg font-bebas uppercase tracking-wide text-white mb-2">Excellence</h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">
                    We never compromise on quality and always strive to exceed expectations.
                  </p>
                </div>
                <div className="rounded-xl bg-black/80 border border-white/10 p-6 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                  <h4 className="text-lg font-bebas uppercase tracking-wide text-white mb-2">Innovation</h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">
                    We stay ahead of industry trends to deliver cutting-edge solutions.
                  </p>
                </div>
                <div className="rounded-xl bg-black/80 border border-white/10 p-6 hover:bg-black/90 hover:border-white/20 transition-all duration-300">
                  <h4 className="text-lg font-bebas uppercase tracking-wide text-white mb-2">Partnership</h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">
                    Your success is our success. We're committed to long-term relationships.
                  </p>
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
          { label: "Contact", href: "/contact" },
        ]}
      />
    </div>
  );
};

export default About;

