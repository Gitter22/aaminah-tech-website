"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  Code2,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  Phone,
  Store,
  X,
} from "lucide-react";

const communityProducts = [
  {
    name: "Masjid Idara",
    description:
      "Comprehensive mosque administration app for admins to manage daily operations, donations, and community events efficiently.",
    icon: Building2,
  },
  {
    name: "Madresa Idara",
    description:
      "Streamlined administration app for Madresas to manage students, attendance, fees, and curriculum progress.",
    icon: BookOpen,
  },
  {
    name: "Khidmat Idara",
    description:
      "Management platform for charitable institutions and groups working tirelessly for the welfare of the poor and needy.",
    icon: HeartHandshake,
  },
  {
    name: "ZakatPay",
    description:
      "Accurate Zakat calculation and transparent distribution platform to seamlessly connect donors with eligible recipients.",
    icon: Calculator,
  },
];

const businessProducts = [
  {
    name: "UmmahConnect",
    description:
      "A dedicated marketplace to buy and sell products, find technicians, service providers, and artists within the Muslim community.",
    icon: Store,
  },
  {
    name: "Tijarah ERP",
    description:
      "Complete lifecycle ERP software tailored specifically for Muslim-owned local shops and growing businesses.",
    icon: Briefcase,
  },
  {
    name: "Taleem CRM",
    description:
      "Purpose-built CRM software designed to streamline operations and communications for Muslim-run schools.",
    icon: GraduationCap,
  },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand">
              <Code2 className="h-6 w-6 text-accent" />
            </div>
            <div>
              <span className="block leading-none font-display text-xl font-bold tracking-tight text-neutral-900">
                Aaminah Tech
              </span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-wider text-neutral-500">
                Technology you can trust
              </span>
            </div>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#community"
              className="text-sm font-medium text-neutral-600 hover:text-brand"
            >
              Community
            </a>
            <a
              href="#business"
              className="text-sm font-medium text-neutral-600 hover:text-brand"
            >
              Business
            </a>
            <a
              href="#custom"
              className="text-sm font-medium text-neutral-600 hover:text-brand"
            >
              Custom Solutions
            </a>
            <a
              href="#contact"
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-light"
            >
              Contact Us
            </a>
          </div>

          <button
            type="button"
            className="p-2 text-neutral-600 md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-neutral-200 bg-white md:hidden"
          >
            <div className="flex flex-col gap-4 px-4 py-6">
              <a
                href="#community"
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-neutral-900"
              >
                Community
              </a>
              <a
                href="#business"
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-neutral-900"
              >
                Business
              </a>
              <a
                href="#custom"
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-neutral-900"
              >
                Custom Solutions
              </a>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 rounded-xl bg-brand px-5 py-3 text-center text-base font-medium text-white"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 pb-20 pt-32 lg:pb-32 lg:pt-48">
      <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_top_right,_var(--color-brand)_0%,_transparent_40%)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/30 px-3 py-1.5 text-sm font-medium text-accent">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              Technology you can trust
            </div>
            <h1 className="mb-6 text-5xl leading-[1.1] font-display font-bold tracking-tight text-white lg:text-7xl">
              Free Softwares for the{" "}
              <span className="text-accent">Muslim Community</span>
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-neutral-400 lg:text-xl">
              We build powerful, purpose-driven products for the Ummah and offer
              custom software solutions for your unique business needs.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#community"
                className="flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-semibold text-neutral-950 hover:bg-accent-hover"
              >
                Explore Products <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#custom"
                className="rounded-full bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm hover:bg-white/20"
              >
                Need a custom solution?
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CommunitySection() {
  return (
    <section id="community" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <h2 className="mb-4 text-3xl font-display font-bold text-neutral-900 lg:text-4xl">
            Community Initiatives
          </h2>
          <p className="text-lg text-neutral-600">
            Dedicated platforms built to streamline operations for Islamic
            institutions, completely free of charge.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {communityProducts.map((product, idx) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group rounded-3xl border border-neutral-200 bg-neutral-50 p-8 transition-all duration-300 hover:border-brand/30 hover:bg-white hover:shadow-xl hover:shadow-brand/5"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-200 transition-colors group-hover:bg-brand/10">
                <product.icon className="h-7 w-7 text-neutral-700 transition-colors group-hover:text-brand" />
              </div>
              <h3 className="mb-3 text-2xl font-display font-bold text-neutral-900">
                {product.name}
              </h3>
              <p className="leading-relaxed text-neutral-600">
                {product.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BusinessSection() {
  return (
    <section id="business" className="bg-neutral-100 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <h2 className="mb-4 text-3xl font-display font-bold text-neutral-900 lg:text-4xl">
            Business Solutions
          </h2>
          <p className="text-lg text-neutral-600">
            Enterprise-grade software designed to empower Muslim-owned
            businesses and educational institutions.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {businessProducts.map((product, idx) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group flex h-full flex-col rounded-3xl border border-neutral-200 bg-white p-8 transition-all duration-300 hover:border-accent hover:shadow-2xl hover:shadow-accent/5"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-100 transition-colors group-hover:bg-accent/20">
                <product.icon className="h-7 w-7 text-neutral-700 transition-colors group-hover:text-brand" />
              </div>
              <h3 className="mb-3 text-2xl font-display font-bold text-neutral-900">
                {product.name}
              </h3>
              <p className="flex-grow leading-relaxed text-neutral-600">
                {product.description}
              </p>
              <div className="mt-8 border-t border-neutral-100 pt-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-accent"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomSolutions() {
  return (
    <section id="custom" className="relative overflow-hidden bg-brand py-24">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-4xl font-display font-bold text-white lg:text-5xl">
              Need a custom solution?
            </h2>
            <p className="mb-8 text-lg text-neutral-300">
              We understand that every organization has unique challenges. Our
              team of expert engineers is ready to build tailored software that
              fits your exact requirements.
            </p>
            <ul className="mb-10 space-y-4">
              {[
                "Web & Mobile App Development",
                "Custom ERP & CRM Systems",
                "API Integration & Automation",
                "UI/UX Design & Prototyping",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            id="contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl bg-white p-8 shadow-2xl"
          >
            <h3 className="mb-6 text-2xl font-display font-bold text-neutral-900">
              Contact Us
            </h3>
            <form
              className="space-y-4"
              onSubmit={(event) => event.preventDefault()}
            >
              <div>
                <label
                  className="mb-1 block text-sm font-medium text-neutral-700"
                  htmlFor="name"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  className="mb-1 block text-sm font-medium text-neutral-700"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  className="mb-1 block text-sm font-medium text-neutral-700"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full resize-none rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-brand py-4 font-semibold text-white hover:bg-brand-light"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-neutral-900 bg-neutral-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-brand">
                <Code2 className="h-5 w-5 text-accent" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Aaminah Tech
              </span>
            </div>
            <p className="mb-6 max-w-sm text-neutral-400">
              Technology you can trust. Empowering the Muslim community with
              free software and providing top-tier custom solutions for
              businesses.
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold text-white">Products</h4>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <a href="#community" className="hover:text-accent">
                  Masjid Idara
                </a>
              </li>
              <li>
                <a href="#community" className="hover:text-accent">
                  Madresa Idara
                </a>
              </li>
              <li>
                <a href="#community" className="hover:text-accent">
                  ZakatPay
                </a>
              </li>
              <li>
                <a href="#business" className="hover:text-accent">
                  UmmahConnect
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold text-white">Contact</h4>
            <ul className="space-y-3 text-neutral-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" /> salam@aaminahtech.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" /> +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> Global Remote Team
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-8 text-center text-sm text-neutral-500 md:flex-row md:text-left">
          <p>
            &copy; {new Date().getFullYear()} Aaminah Tech. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-50 selection:bg-accent selection:text-brand">
      <Navbar />
      <main>
        <Hero />
        <CommunitySection />
        <BusinessSection />
        <CustomSolutions />
      </main>
      <Footer />
    </div>
  );
}
