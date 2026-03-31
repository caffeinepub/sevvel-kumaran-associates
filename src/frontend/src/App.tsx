import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ClipboardList,
  Clock,
  Facebook,
  FileText,
  Instagram,
  LineChart,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Receipt,
  Search,
  ShieldCheck,
  TrendingUp,
  Twitter,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Insights", href: "#insights" },
  { label: "Contact Us", href: "#contact" },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Expert Guidance",
    desc: "Personalized tax advice from certified professionals with decades of experience.",
  },
  {
    icon: Clock,
    title: "Timely Filing",
    desc: "Never miss a deadline with our proactive approach and automated reminders.",
  },
  {
    icon: TrendingUp,
    title: "Maximum Savings",
    desc: "Optimize your tax liability legally and efficiently with smart planning.",
  },
];

const SERVICES = [
  {
    icon: FileText,
    title: "Income Tax Filing",
    desc: "Accurate and timely ITR filing for individuals and HUFs.",
  },
  {
    icon: Receipt,
    title: "GST Registration & Filing",
    desc: "End-to-end GST compliance, registration, and periodic returns.",
  },
  {
    icon: Search,
    title: "Tax Audit & Assessment",
    desc: "Thorough audit support and representation before tax authorities.",
  },
  {
    icon: Building2,
    title: "Corporate Tax Planning",
    desc: "Strategic tax structuring for businesses to minimize liabilities.",
  },
  {
    icon: LineChart,
    title: "Financial Advisory",
    desc: "Holistic financial planning aligned with your business goals.",
  },
  {
    icon: ClipboardList,
    title: "Regulatory Compliance",
    desc: "Stay compliant with ROC, FEMA, and other regulatory requirements.",
  },
];

const INSIGHTS = [
  {
    img: "/assets/generated/insight-gst.dim_400x250.jpg",
    title: "Understanding GST Updates 2026",
    date: "March 10, 2026",
    category: "GST",
  },
  {
    img: "/assets/generated/insight-income-tax.dim_400x250.jpg",
    title: "Income Tax Slabs Explained",
    date: "February 22, 2026",
    category: "Income Tax",
  },
  {
    img: "/assets/generated/insight-corporate.dim_400x250.jpg",
    title: "Corporate Tax Planning Tips",
    date: "February 5, 2026",
    category: "Corporate",
  },
  {
    img: "/assets/generated/insight-compliance.dim_400x250.jpg",
    title: "Compliance Calendar 2026",
    date: "January 15, 2026",
    category: "Compliance",
  },
];

const SERVICE_TYPES = [
  "Income Tax Filing",
  "GST Registration & Filing",
  "Tax Audit & Assessment",
  "Corporate Tax Planning",
  "Financial Advisory",
  "Regulatory Compliance",
];

function SKLogo({ white = false }: { white?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-lg font-serif"
        style={{ background: "oklch(var(--teal))" }}
      >
        SK
      </div>
      <div className="leading-tight">
        <div
          className={`font-bold text-sm tracking-wide ${white ? "text-sk-footer-text" : "text-sk-navy"}`}
        >
          Sevvel Kumaran
        </div>
        <div
          className={`text-xs font-medium tracking-widest uppercase ${white ? "text-sk-footer-muted" : "text-sk-body-text"}`}
        >
          Associates
        </div>
      </div>
    </div>
  );
}

function Header({ onBookConsultation }: { onBookConsultation: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-xs">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <SKLogo />
          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-medium text-sk-body-text hover:text-sk-teal transition-colors rounded-md hover:bg-sk-section-bg"
                data-ocid={`nav.${link.label.toLowerCase().replace(/ /g, "-")}.link`}
              >
                {link.label}
              </button>
            ))}
            <Button
              className="ml-4 bg-sk-teal hover:bg-sk-teal/90 text-white"
              onClick={onBookConsultation}
              data-ocid="header.book_consultation.button"
            >
              Book Consultation
            </Button>
          </nav>
          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-sk-navy"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="header.menu.toggle"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-white overflow-hidden"
          >
            <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left px-3 py-2.5 text-sm font-medium text-sk-body-text hover:text-sk-teal rounded-md hover:bg-sk-section-bg transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <Button
                className="mt-2 bg-sk-teal hover:bg-sk-teal/90 text-white"
                onClick={onBookConsultation}
              >
                Book Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection({
  onBookConsultation,
}: { onBookConsultation: () => void }) {
  return (
    <section
      id="home"
      className="bg-white py-16 lg:py-24"
      data-ocid="hero.section"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
              style={{
                background: "oklch(var(--teal) / 0.1)",
                color: "oklch(var(--teal))",
              }}
            >
              Trusted Since 2016
            </span>
            <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-sk-navy leading-tight mb-6">
              Expert Tax Solutions{" "}
              <span style={{ color: "oklch(var(--teal))" }}>
                for Every Need
              </span>
            </h1>
            <p className="text-sk-body-text text-lg leading-relaxed mb-8 max-w-lg">
              Sevvel Kumaran Associates is a premier tax consultancy serving
              individuals and businesses across Tamil Nadu. We deliver accurate,
              timely, and legally optimized tax solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-sk-teal hover:bg-sk-teal/90 text-white px-8"
                onClick={() => {
                  const el = document.querySelector("#services");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="hero.explore_services.button"
              >
                Explore Our Services
                <ArrowRight className="ml-2" size={16} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-sk-navy text-sk-navy hover:bg-sk-section-bg"
                onClick={onBookConsultation}
                data-ocid="hero.book_consultation.button"
              >
                Book Consultation
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-8">
              {[
                { value: "9+", label: "Years Experience" },
                { value: "2000+", label: "Clients Served" },
                { value: "100%", label: "Compliance Rate" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-sk-navy">
                    {stat.value}
                  </div>
                  <div className="text-xs text-sk-body-text font-medium mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src="/assets/generated/hero-office.dim_800x600.jpg"
                alt="Tax consultation office"
                className="w-full h-80 lg:h-[480px] object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(var(--teal) / 0.15) 0%, transparent 60%)",
                }}
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-card p-4 flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "oklch(var(--teal) / 0.1)" }}
              >
                <ShieldCheck
                  size={20}
                  style={{ color: "oklch(var(--teal))" }}
                />
              </div>
              <div>
                <div className="text-sm font-bold text-sk-navy">
                  Certified Professionals
                </div>
                <div className="text-xs text-sk-body-text">
                  CA & Tax Experts
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-16 bg-sk-section-bg"
      data-ocid="features.section"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl text-sk-navy mb-4">
            Key Features
          </h2>
          <p className="text-sk-body-text max-w-xl mx-auto">
            Why thousands of clients trust us with their tax needs.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`features.item.${i + 1}`}
            >
              <div className="bg-white rounded-xl p-6 shadow-card border border-border h-full hover:shadow-card-hover transition-shadow">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: "oklch(var(--teal) / 0.1)" }}
                >
                  <f.icon size={24} style={{ color: "oklch(var(--teal))" }} />
                </div>
                <h3 className="font-semibold text-sk-navy text-lg mb-2">
                  {f.title}
                </h3>
                <p className="text-sk-body-text text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-white"
      data-ocid="about.section"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src="/assets/generated/team-photo.dim_600x400.jpg"
                alt="Sevvel Kumaran Associates team"
                className="w-full h-72 lg:h-96 object-cover"
              />
            </div>
            <div
              className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-20"
              style={{ background: "oklch(var(--teal))" }}
            />
            <div
              className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full opacity-10"
              style={{ background: "oklch(var(--navy))" }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
              style={{
                background: "oklch(var(--teal) / 0.1)",
                color: "oklch(var(--teal))",
              }}
            >
              About Us
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl text-sk-navy leading-tight mb-4">
              Trusted Tax Partners <span className="block">since 2016</span>
            </h2>
            <p className="text-sk-body-text leading-relaxed mb-4">
              Sevvel Kumaran Associates is a premier tax consultancy serving
              individuals and businesses across Tamil Nadu. Founded in 2016, we
              have built a reputation for excellence, integrity, and
              client-first service.
            </p>
            <p className="text-sk-body-text leading-relaxed mb-6">
              Our team of certified chartered accountants and tax professionals
              specializes in income tax, GST, corporate compliance, and
              financial advisory. We simplify the complex, so you can focus on
              what matters most.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: ShieldCheck, label: "Certified CAs" },
                { icon: Clock, label: "9+ Years Experience" },
                { icon: Building2, label: "Pan Tamil Nadu Presence" },
                { icon: TrendingUp, label: "Award-Winning Service" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon
                    size={16}
                    style={{ color: "oklch(var(--teal))" }}
                  />
                  <span className="text-sm font-medium text-sk-navy">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 font-semibold text-sk-teal hover:gap-3 transition-all"
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              data-ocid="about.meet_team.link"
            >
              Meet Our Founders
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 lg:py-24 bg-sk-section-bg"
      data-ocid="services.section"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl text-sk-navy mb-4">
            Our Core Services
          </h2>
          <p className="text-sk-body-text max-w-xl mx-auto">
            Comprehensive tax and financial services tailored to your unique
            needs.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-ocid={`services.item.${i + 1}`}
            >
              <div className="bg-white rounded-xl p-6 border border-border h-full hover:shadow-card-hover hover:-translate-y-1 transition-all shadow-card group">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background: "oklch(var(--teal) / 0.1)" }}
                >
                  <svc.icon size={24} style={{ color: "oklch(var(--teal))" }} />
                </div>
                <h3 className="font-semibold text-sk-navy text-base mb-2">
                  {svc.title}
                </h3>
                <p className="text-sk-body-text text-sm leading-relaxed">
                  {svc.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InsightsSection() {
  return (
    <section
      id="insights"
      className="py-16 lg:py-24 bg-white"
      data-ocid="insights.section"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl text-sk-navy mb-4">
            Insights
          </h2>
          <p className="text-sk-body-text max-w-xl mx-auto">
            Stay updated with the latest tax news, regulatory changes, and
            expert tips.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSIGHTS.map((article, i) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-ocid={`insights.item.${i + 1}`}
            >
              <div className="bg-white rounded-xl border border-border overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all h-full flex flex-col">
                <div className="overflow-hidden h-40">
                  <img
                    src={article.img}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider mb-2"
                    style={{ color: "oklch(var(--teal))" }}
                  >
                    {article.category}
                  </span>
                  <h3 className="font-semibold text-sk-navy text-sm leading-snug mb-2 flex-1">
                    {article.title}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {article.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Not connected to backend");
      return;
    }
    setSubmitting(true);
    try {
      await actor.submitContactForm(
        form.name,
        form.email,
        form.phone,
        form.message,
      );
      toast.success("Message sent! We'll get back to you shortly.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-sk-section-bg"
      data-ocid="contact.section"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl text-sk-navy mb-4">
            Contact Us
          </h2>
          <p className="text-sk-body-text max-w-xl mx-auto">
            Have questions? Reach out to our team and we'll be happy to help.
          </p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-semibold text-sk-navy text-xl mb-6">
              Get in Touch
            </h3>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "oklch(var(--teal) / 0.1)" }}
                >
                  <MapPin size={18} style={{ color: "oklch(var(--teal))" }} />
                </div>
                <div>
                  <div className="font-medium text-sk-navy text-sm mb-0.5">
                    Office Address
                  </div>
                  <div className="text-sk-body-text text-sm leading-relaxed">
                    Flat No. T7, Pramoda Apartments,
                    <br />
                    NCK Avenue, Guduvanchery - 603202,
                    <br />
                    Tamil Nadu, India
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "oklch(var(--teal) / 0.1)" }}
                >
                  <MapPin size={18} style={{ color: "oklch(var(--teal))" }} />
                </div>
                <div>
                  <div className="font-medium text-sk-navy text-sm mb-0.5">
                    Branch Address
                  </div>
                  <div className="text-sk-body-text text-sm leading-relaxed">
                    30D-Bharathiar 5th Street,
                    <br />
                    Sanakrankovil - 627756,
                    <br />
                    Tamil Nadu, India
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "oklch(var(--teal) / 0.1)" }}
                >
                  <Phone size={18} style={{ color: "oklch(var(--teal))" }} />
                </div>
                <div>
                  <div className="font-medium text-sk-navy text-sm mb-0.5">
                    Phone
                  </div>
                  <div className="text-sk-body-text text-sm">
                    +91 95973 42118
                  </div>
                  <div className="text-sk-body-text text-sm">
                    +91 90421 02537
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "oklch(var(--teal) / 0.1)" }}
                >
                  <Mail size={18} style={{ color: "oklch(var(--teal))" }} />
                </div>
                <div>
                  <div className="font-medium text-sk-navy text-sm mb-0.5">
                    Email
                  </div>
                  <div className="text-sk-body-text text-sm">
                    sevvelkumaranassociates@gmail.com
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 p-5 bg-white rounded-xl border border-border shadow-card">
              <div className="font-semibold text-sk-navy text-sm mb-1">
                Business Hours
              </div>
              <div className="text-sk-body-text text-sm">
                Monday – Friday: 9:00 AM – 6:00 PM
              </div>
              <div className="text-sk-body-text text-sm">
                Saturday: 10:00 AM – 2:00 PM
              </div>
              <div className="text-sk-body-text text-sm">Sunday: Closed</div>
            </div>
          </motion.div>
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl shadow-card border border-border p-6 space-y-4"
              data-ocid="contact.form"
            >
              <h3 className="font-semibold text-sk-navy text-xl mb-2">
                Send a Message
              </h3>
              <div className="space-y-1">
                <Label
                  htmlFor="contact-name"
                  className="text-sk-navy text-sm font-medium"
                >
                  Full Name
                </Label>
                <Input
                  id="contact-name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                  data-ocid="contact.name.input"
                />
              </div>
              <div className="space-y-1">
                <Label
                  htmlFor="contact-email"
                  className="text-sk-navy text-sm font-medium"
                >
                  Email Address
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  required
                  data-ocid="contact.email.input"
                />
              </div>
              <div className="space-y-1">
                <Label
                  htmlFor="contact-phone"
                  className="text-sk-navy text-sm font-medium"
                >
                  Phone Number
                </Label>
                <Input
                  id="contact-phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  data-ocid="contact.phone.input"
                />
              </div>
              <div className="space-y-1">
                <Label
                  htmlFor="contact-message"
                  className="text-sk-navy text-sm font-medium"
                >
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  placeholder="How can we help you?"
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  required
                  data-ocid="contact.message.textarea"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-sk-teal hover:bg-sk-teal/90 text-white"
                disabled={submitting}
                data-ocid="contact.submit.button"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BookConsultationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    serviceType: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Not connected to backend");
      return;
    }
    if (!form.serviceType) {
      toast.error("Please select a service type");
      return;
    }
    setSubmitting(true);
    try {
      await actor.bookConsultation(
        form.name,
        form.email,
        form.phone,
        form.preferredDate,
        form.serviceType,
      );
      toast.success("Consultation booked! We'll confirm via email.");
      setForm({
        name: "",
        email: "",
        phone: "",
        preferredDate: "",
        serviceType: "",
      });
      onClose();
    } catch {
      toast.error("Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg" data-ocid="consultation.dialog">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl text-sk-navy">
            Book a Consultation
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1">
            <Label
              htmlFor="modal-name"
              className="text-sk-navy text-sm font-medium"
            >
              Full Name
            </Label>
            <Input
              id="modal-name"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              required
              data-ocid="consultation.name.input"
            />
          </div>
          <div className="space-y-1">
            <Label
              htmlFor="modal-email"
              className="text-sk-navy text-sm font-medium"
            >
              Email Address
            </Label>
            <Input
              id="modal-email"
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) =>
                setForm((p) => ({ ...p, email: e.target.value }))
              }
              required
              data-ocid="consultation.email.input"
            />
          </div>
          <div className="space-y-1">
            <Label
              htmlFor="modal-phone"
              className="text-sk-navy text-sm font-medium"
            >
              Phone Number
            </Label>
            <Input
              id="modal-phone"
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              value={form.phone}
              onChange={(e) =>
                setForm((p) => ({ ...p, phone: e.target.value }))
              }
              required
              data-ocid="consultation.phone.input"
            />
          </div>
          <div className="space-y-1">
            <Label
              htmlFor="modal-date"
              className="text-sk-navy text-sm font-medium"
            >
              Preferred Date
            </Label>
            <Input
              id="modal-date"
              type="date"
              value={form.preferredDate}
              onChange={(e) =>
                setForm((p) => ({ ...p, preferredDate: e.target.value }))
              }
              required
              data-ocid="consultation.date.input"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-sk-navy text-sm font-medium">
              Service Type
            </Label>
            <Select
              value={form.serviceType}
              onValueChange={(v) => setForm((p) => ({ ...p, serviceType: v }))}
            >
              <SelectTrigger data-ocid="consultation.service.select">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {SERVICE_TYPES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-ocid="consultation.cancel.button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-sk-teal hover:bg-sk-teal/90 text-white"
              disabled={submitting}
              data-ocid="consultation.submit.button"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Booking...
                </>
              ) : (
                "Confirm Booking"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer
      className="bg-sk-footer-bg text-sk-footer-text"
      data-ocid="footer.section"
    >
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <SKLogo white />
            <p className="mt-4 text-sm text-sk-footer-muted leading-relaxed max-w-xs">
              Premier tax consultancy serving individuals and businesses across
              Tamil Nadu since 2016.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="/"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sk-footer-muted hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sk-footer-text text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.querySelector(link.href);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sk-footer-muted hover:text-sk-footer-text text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sk-footer-text text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {SERVICES.slice(0, 5).map((svc) => (
                <li key={svc.title}>
                  <span className="text-sk-footer-muted text-sm">
                    {svc.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sk-footer-text text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin
                  size={14}
                  className="text-sk-footer-muted mt-0.5 flex-shrink-0"
                />
                <span className="text-sk-footer-muted text-sm leading-relaxed">
                  Flat No. T7, Pramoda Apartments,
                  <br />
                  NCK Avenue, Guduvanchery - 603202
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin
                  size={14}
                  className="text-sk-footer-muted mt-0.5 flex-shrink-0"
                />
                <span className="text-sk-footer-muted text-sm leading-relaxed">
                  30D-Bharathiar 5th Street,
                  <br />
                  Sanakrankovil - 627756
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone
                  size={14}
                  className="text-sk-footer-muted flex-shrink-0"
                />
                <span className="text-sk-footer-muted text-sm">
                  +91 95973 42118
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail
                  size={14}
                  className="text-sk-footer-muted flex-shrink-0"
                />
                <span className="text-sk-footer-muted text-sm">
                  sevvelkumaranassociates@gmail.com
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t"
        style={{ borderColor: "oklch(var(--footer-text) / 0.1)" }}
      >
        <div className="container mx-auto px-4 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-sk-footer-muted text-xs">
            © {year} Sevvel Kumaran Associates. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-sk-footer-muted">
            <span className="hover:text-sk-footer-text transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-sk-footer-text transition-colors cursor-pointer">
              Terms of Service
            </span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sk-footer-text transition-colors"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-right" />
      <Header onBookConsultation={() => setConsultationOpen(true)} />
      <main className="flex-1">
        <HeroSection onBookConsultation={() => setConsultationOpen(true)} />
        <FeaturesSection />
        <AboutSection />
        <ServicesSection />
        <InsightsSection />
        <ContactSection />
      </main>
      <Footer />
      <BookConsultationModal
        open={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </div>
  );
}
