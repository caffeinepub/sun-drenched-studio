import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ArrowRight,
  Building2,
  Home,
  Instagram,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SiLinkedin, SiPinterest } from "react-icons/si";
import { toast } from "sonner";
import { useSubmitContactForm } from "./hooks/useQueries";

const queryClient = new QueryClient();

const NAV_LINKS = [
  { label: "PORTFOLIO", href: "#portfolio" },
  { label: "SERVICES", href: "#services" },
  { label: "ABOUT", href: "#about" },
  { label: "JOURNALS", href: "#testimonials" },
  { label: "CONTACT", href: "#contact" },
];

const SERVICES = [
  {
    icon: Home,
    title: "Residential Design",
    desc: "Full-service home transformations that reflect your personality, lifestyle, and the warmth of California living.",
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    desc: "Thoughtful commercial interiors that elevate brand identity and create lasting impressions for clients and teams alike.",
  },
  {
    icon: Layers,
    title: "Interior Staging",
    desc: "Strategic staging that maximizes a property's appeal — where every detail tells a story of possibility.",
  },
  {
    icon: MessageCircle,
    title: "Design Consultation",
    desc: "One-on-one guidance sessions to align your vision, clarify your aesthetic, and outline a clear design roadmap.",
  },
];

const PORTFOLIO = [
  {
    img: "/assets/generated/portfolio-dining.dim_800x600.jpg",
    label: "The Sandoval Residence",
    sub: "Santa Barbara, CA",
  },
  {
    img: "/assets/generated/portfolio-bedroom.dim_800x600.jpg",
    label: "Coastal Retreat",
    sub: "Montecito, CA",
  },
  {
    img: "/assets/generated/portfolio-kitchen.dim_800x600.jpg",
    label: "The Hartley Kitchen",
    sub: "Santa Ynez, CA",
  },
  {
    img: "/assets/generated/portfolio-office.dim_800x600.jpg",
    label: "Studio Aura Office",
    sub: "Los Angeles, CA",
  },
  {
    img: "/assets/generated/portfolio-bath.dim_800x600.jpg",
    label: "Travertine Sanctuary",
    sub: "Ojai, CA",
  },
  {
    img: "/assets/generated/portfolio-outdoor.dim_800x600.jpg",
    label: "The Cortez Garden",
    sub: "Santa Barbara, CA",
  },
];

const TESTIMONIALS = [
  {
    name: "Margaux Delacroix",
    location: "Montecito, CA",
    quote:
      "Working with Sun Drenched Studio was transformative. They didn't just redesign our home — they redesigned how we feel inside it. Every morning feels like waking up in a dream.",
    rating: 5,
  },
  {
    name: "James & Priya Whitmore",
    location: "Santa Barbara, CA",
    quote:
      "The team understood our vision before we could even articulate it. Our living room now perfectly balances warmth and sophistication. We couldn't be happier.",
    rating: 5,
  },
  {
    name: "Sofia Navarro",
    location: "Ojai, CA",
    quote:
      "From first consultation to final reveal, the process was seamless and deeply personal. Sun Drenched Studio created a sanctuary I never want to leave.",
    rating: 5,
  },
];

const STAR_KEYS = ["a", "b", "c", "d", "e"];

function FadeInSection({
  children,
  className = "",
}: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-sm shadow-warm"
          : "bg-background"
      } border-b border-border`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex-shrink-0" data-ocid="nav.link">
          <img
            src="/assets/generated/logo-transparent.png"
            alt="Sun Drenched Studio"
            className="h-12 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-ocid="nav.link"
              className="font-sans text-xs font-medium tracking-widest text-brand-warmgray hover:text-brand-terracotta transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <a href="#contact">
            <Button
              data-ocid="nav.primary_button"
              className="bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-sans text-xs tracking-widest2 px-6 py-3 h-auto rounded-none"
            >
              BOOK A CONSULTATION
            </Button>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="lg:hidden text-brand-charcoal"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-background border-t border-border"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  data-ocid="nav.link"
                  className="font-sans text-xs font-medium tracking-widest text-brand-warmgray hover:text-brand-terracotta transition-colors py-2"
                >
                  {link.label}
                </a>
              ))}
              <Button
                data-ocid="nav.primary_button"
                className="w-full bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-sans text-xs tracking-widest2 h-auto py-3 rounded-none mt-2"
                onClick={() => {
                  setMobileOpen(false);
                  window.location.hash = "contact";
                }}
              >
                BOOK A CONSULTATION
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <img
        src="/assets/generated/hero-interior.dim_1600x900.jpg"
        alt="Sun-drenched interior living room"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-brand-charcoal/40" />
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-sans text-xs tracking-widest3 uppercase mb-6 text-white/80"
        >
          Interior Design · Ahmedabad, Gujarat, India
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl font-light leading-tight mb-6"
        >
          Where Light
          <br />
          <em>Meets Design</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="font-sans text-base md:text-lg font-light text-white/85 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          A home that feels like a Sunday afternoon — effortless, warm, and
          unmistakably yours.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#portfolio">
            <Button
              data-ocid="hero.primary_button"
              className="bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-sans text-xs tracking-widest2 px-10 py-4 h-auto rounded-none"
            >
              EXPLORE OUR WORK
            </Button>
          </a>
          <a href="#contact">
            <Button
              data-ocid="hero.secondary_button"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white/10 font-sans text-xs tracking-widest2 px-10 py-4 h-auto rounded-none"
            >
              GET IN TOUCH
            </Button>
          </a>
        </motion.div>
      </div>
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-sans text-[10px] tracking-widest3 text-white/60 uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.4 }}
          className="w-px h-10 bg-white/40"
        />
      </motion.div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-28 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <FadeInSection className="text-center mb-16">
          <p className="font-sans text-xs tracking-widest2 uppercase text-brand-terracotta mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal">
            Our Services
          </h2>
        </FadeInSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group flex flex-col items-start p-8 border border-border hover:border-brand-terracotta/40 hover:shadow-warm transition-all duration-300 bg-background"
            >
              <div className="mb-6 p-3 border border-border group-hover:border-brand-terracotta/40 transition-colors">
                <s.icon
                  className="w-5 h-5 text-brand-terracotta"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="font-serif text-xl font-medium text-brand-charcoal mb-3">
                {s.title}
              </h3>
              <p className="font-sans text-sm text-brand-warmgray leading-relaxed mb-6 flex-1">
                {s.desc}
              </p>
              <a
                href="#contact"
                data-ocid="services.link"
                className="font-sans text-xs tracking-widest text-brand-terracotta flex items-center gap-2 hover:gap-3 transition-all"
              >
                LEARN MORE <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="py-28 px-6 bg-muted/40">
      <div className="max-w-7xl mx-auto">
        <FadeInSection className="text-center mb-16">
          <p className="font-sans text-xs tracking-widest2 uppercase text-brand-terracotta mb-4">
            Selected Work
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal">
            Featured Portfolio
          </h2>
        </FadeInSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.1 }}
              data-ocid={`portfolio.item.${i + 1}`}
              className="group cursor-pointer overflow-hidden"
            >
              <div className="overflow-hidden aspect-[4/3]">
                <img
                  src={p.img}
                  alt={p.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="pt-4 pb-2">
                <p className="font-serif text-lg text-brand-charcoal">
                  {p.label}
                </p>
                <p className="font-sans text-xs text-brand-warmgray tracking-wide mt-1">
                  {p.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <FadeInSection className="text-center mt-14">
          <a href="#contact">
            <Button
              data-ocid="portfolio.primary_button"
              variant="outline"
              className="border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-white font-sans text-xs tracking-widest2 px-10 py-4 h-auto rounded-none transition-colors"
            >
              VIEW ALL PROJECTS
            </Button>
          </a>
        </FadeInSection>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section id="about" className="py-28 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Left: image + text */}
        <FadeInSection className="px-6 lg:pl-12 lg:pr-16 flex flex-col justify-center">
          <div className="mb-10 overflow-hidden">
            <img
              src="/assets/generated/philosophy-studio.dim_800x700.jpg"
              alt="Sun Drenched Studio design philosophy"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          <p className="font-sans text-xs tracking-widest2 uppercase text-brand-terracotta mb-4">
            Our Approach
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal mb-6 leading-snug">
            The Sun Drenched
            <br />
            <em>Philosophy</em>
          </h2>
          <p className="font-sans text-sm text-brand-warmgray leading-relaxed">
            Interior design is an act of storytelling. As a solo practice, Sun
            Drenched Studio offers a highly personal, collaborative journey to
            uncover the soul of a home. We don&rsquo;t believe in fleeting
            trends; we believe in &lsquo;Sun-Drenched&rsquo; moments &mdash;
            spaces filled with warmth, curated memories, and intentional
            details. Our goal is to create environments that feel like a Sunday
            afternoon: effortless, authentic, and uniquely yours.
          </p>
        </FadeInSection>

        {/* Right: contact form */}
        <div
          id="contact"
          className="relative flex items-center"
          style={{
            backgroundImage:
              "linear-gradient(135deg, oklch(0.745 0.06 75 / 0.95), oklch(0.618 0.13 47 / 0.85))",
          }}
        >
          <FadeInSection className="w-full px-6 lg:px-16 py-20">
            <p className="font-sans text-xs tracking-widest2 uppercase text-white/70 mb-4">
              Get In Touch
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-white mb-8 leading-snug">
              Let's Create Your
              <br />
              <em>Sanctuary</em>
            </h2>
            <ContactForm />
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const mutation = useSubmitContactForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync(form);
      toast.success("Thank you! We'll be in touch soon.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        data-ocid="contact.input"
        placeholder="Your Name"
        value={form.name}
        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
        required
        className="bg-white/20 border-white/30 text-white placeholder:text-white/50 rounded-none focus:border-white focus-visible:ring-0 focus-visible:ring-offset-0"
      />
      <Input
        data-ocid="contact.input"
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
        required
        className="bg-white/20 border-white/30 text-white placeholder:text-white/50 rounded-none focus:border-white focus-visible:ring-0 focus-visible:ring-offset-0"
      />
      <Input
        data-ocid="contact.input"
        placeholder="Phone Number"
        value={form.phone}
        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
        className="bg-white/20 border-white/30 text-white placeholder:text-white/50 rounded-none focus:border-white focus-visible:ring-0 focus-visible:ring-offset-0"
      />
      <Textarea
        data-ocid="contact.textarea"
        placeholder="Tell us about your project..."
        value={form.message}
        onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
        rows={4}
        required
        className="bg-white/20 border-white/30 text-white placeholder:text-white/50 rounded-none resize-none focus:border-white focus-visible:ring-0 focus-visible:ring-offset-0"
      />
      {mutation.isPending && (
        <p
          data-ocid="contact.loading_state"
          className="font-sans text-xs text-white/70"
        >
          Sending...
        </p>
      )}
      {mutation.isSuccess && (
        <p
          data-ocid="contact.success_state"
          className="font-sans text-xs text-white"
        >
          ✓ Message sent! We'll be in touch soon.
        </p>
      )}
      <Button
        data-ocid="contact.submit_button"
        type="submit"
        disabled={mutation.isPending}
        className="w-full bg-white text-brand-charcoal hover:bg-white/90 font-sans text-xs tracking-widest2 h-auto py-4 rounded-none"
      >
        {mutation.isPending ? "SENDING..." : "SEND MESSAGE"}
      </Button>
    </form>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-28 px-6 bg-brand-sandy/20">
      <div className="max-w-7xl mx-auto">
        <FadeInSection className="text-center mb-16">
          <p className="font-sans text-xs tracking-widest2 uppercase text-brand-terracotta mb-4">
            Client Stories
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal">
            What Our Clients Say
          </h2>
        </FadeInSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              data-ocid={`testimonials.item.${i + 1}`}
              className="bg-background p-8 border border-border"
            >
              <div className="flex gap-1 mb-5">
                {STAR_KEYS.slice(0, t.rating).map((k) => (
                  <Star
                    key={k}
                    size={14}
                    className="fill-brand-terracotta text-brand-terracotta"
                  />
                ))}
              </div>
              <p className="font-serif text-lg italic text-brand-charcoal leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="pt-4 border-t border-border">
                <p className="font-sans text-sm font-medium text-brand-charcoal">
                  {t.name}
                </p>
                <p className="font-sans text-xs text-brand-warmgray mt-1">
                  {t.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-brand-footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-10 border-b border-white/20">
          {/* Logo */}
          <div>
            <img
              src="/assets/generated/logo-transparent.png"
              alt="Sun Drenched Studio"
              className="h-14 w-auto object-contain mb-4"
            />
            <p className="font-sans text-xs text-brand-charcoal/70 leading-relaxed">
              Boutique interior design rooted in the warmth and light of
              Ahmedabad, Gujarat, India.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="font-sans text-xs tracking-widest uppercase text-brand-charcoal/60 mb-2">
              Navigation
            </p>
            {[
              "Portfolio",
              "Services",
              "About",
              "Journals",
              "Contact",
              "FAQ",
            ].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                data-ocid="footer.link"
                className="font-sans text-sm text-brand-charcoal hover:text-brand-terracotta transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social + Location */}
          <div>
            <p className="font-sans text-xs tracking-widest uppercase text-brand-charcoal/60 mb-4">
              Connect
            </p>
            <div className="flex gap-4 mb-6">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.link"
                className="text-brand-charcoal hover:text-brand-terracotta transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.link"
                className="text-brand-charcoal hover:text-brand-terracotta transition-colors"
                aria-label="Pinterest"
              >
                <SiPinterest size={20} />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.link"
                className="text-brand-charcoal hover:text-brand-terracotta transition-colors"
                aria-label="LinkedIn"
              >
                <SiLinkedin size={20} />
              </a>
            </div>
            <div className="flex items-center gap-2 text-brand-charcoal">
              <MapPin size={14} className="text-brand-terracotta" />
              <span className="font-sans text-sm">
                SG Highway, Ahmedabad, Gujarat, India
              </span>
            </div>
            <p className="font-sans text-sm text-brand-charcoal/70 mt-2">
              hello@sundrenchedstudio.com
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-sans text-xs text-brand-charcoal/50">
            © {year} Sun Drenched Studio. All rights reserved.
          </p>
          <p className="font-sans text-xs text-brand-charcoal/50">
            Built with ❤ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-terracotta transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function AppContent() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Philosophy />
        <Testimonials />
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
