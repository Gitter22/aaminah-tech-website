/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  BookOpen, 
  HeartHandshake, 
  Calculator, 
  Store, 
  GraduationCap, 
  Briefcase,
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  Code2
} from 'lucide-react';

const communityProducts = [
  {
    name: 'Masjid Idara',
    description: 'Comprehensive mosque administration app for admins to manage daily operations, donations, and community events efficiently.',
    icon: Building2,
  },
  {
    name: 'Madresa Idara',
    description: 'Streamlined administration app for Madresas to manage students, attendance, fees, and curriculum progress.',
    icon: BookOpen,
  },
  {
    name: 'Khidmat Idara',
    description: 'Management platform for charitable institutions and groups working tirelessly for the welfare of the poor and needy.',
    icon: HeartHandshake,
  },
  {
    name: 'ZakatPay',
    description: 'Accurate Zakat calculation and transparent distribution platform to seamlessly connect donors with eligible recipients.',
    icon: Calculator,
  }
];

const businessProducts = [
  {
    name: 'UmmahConnect',
    description: 'A dedicated marketplace to buy/sell products, find technicians, service providers, and artists within the Muslim community.',
    icon: Store,
  },
  {
    name: 'Tijarah ERP',
    description: 'Complete lifecycle ERP software tailored specifically for Muslim-owned local shops and growing businesses.',
    icon: Briefcase,
  },
  {
    name: 'Taleem CRM',
    description: 'Purpose-built CRM software designed to streamline operations and communications for Muslim-run schools.',
    icon: GraduationCap,
  }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center">
              <Code2 className="text-accent w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-xl text-neutral-900 tracking-tight block leading-none">Aaminah Tech</span>
              <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider mt-1 block">Technology you can trust</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#community" className="text-sm font-medium text-neutral-600 hover:text-brand transition-colors">Community</a>
            <a href="#business" className="text-sm font-medium text-neutral-600 hover:text-brand transition-colors">Business</a>
            <a href="#custom" className="text-sm font-medium text-neutral-600 hover:text-brand transition-colors">Custom Solutions</a>
            <a href="#contact" className="px-5 py-2.5 bg-brand text-white text-sm font-medium rounded-full hover:bg-brand-light transition-colors">
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-neutral-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-neutral-200 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              <a href="#community" onClick={() => setIsOpen(false)} className="text-base font-medium text-neutral-900">Community</a>
              <a href="#business" onClick={() => setIsOpen(false)} className="text-base font-medium text-neutral-900">Business</a>
              <a href="#custom" onClick={() => setIsOpen(false)} className="text-base font-medium text-neutral-900">Custom Solutions</a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="px-5 py-3 bg-brand text-white text-center text-base font-medium rounded-xl mt-2">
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
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-neutral-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-brand)_0%,_transparent_40%)] opacity-30"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/30 border border-brand/50 text-accent text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              Technology you can trust
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold text-white tracking-tight leading-[1.1] mb-6">
              Free Softwares for the <span className="text-accent">Muslim Community</span>
            </h1>
            <p className="text-lg lg:text-xl text-neutral-400 mb-10 max-w-2xl leading-relaxed">
              We build powerful, purpose-driven products for the Ummah and offer custom software solutions for your unique business needs.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#community" className="px-8 py-4 bg-accent text-neutral-950 font-semibold rounded-full hover:bg-accent-hover transition-colors flex items-center gap-2">
                Explore Products <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#custom" className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm">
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
    <section id="community" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-neutral-900 mb-4">Community Initiatives</h2>
          <p className="text-neutral-600 text-lg">Dedicated platforms built to streamline operations for Islamic institutions, completely free of charge.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {communityProducts.map((product, idx) => (
            <motion.div 
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group p-8 rounded-3xl border border-neutral-200 bg-neutral-50 hover:bg-white hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-neutral-200 group-hover:bg-brand/10 flex items-center justify-center mb-6 transition-colors">
                <product.icon className="w-7 h-7 text-neutral-700 group-hover:text-brand transition-colors" />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">{product.name}</h3>
              <p className="text-neutral-600 leading-relaxed">{product.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BusinessSection() {
  return (
    <section id="business" className="py-24 bg-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-neutral-900 mb-4">Business Solutions</h2>
          <p className="text-neutral-600 text-lg">Enterprise-grade software designed to empower Muslim-owned businesses and educational institutions.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {businessProducts.map((product, idx) => (
            <motion.div 
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group p-8 rounded-3xl bg-white border border-neutral-200 hover:border-accent hover:shadow-2xl hover:shadow-accent/5 transition-all duration-300 flex flex-col h-full"
            >
              <div className="w-14 h-14 rounded-2xl bg-neutral-100 group-hover:bg-accent/20 flex items-center justify-center mb-6 transition-colors">
                <product.icon className="w-7 h-7 text-neutral-700 group-hover:text-brand transition-colors" />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">{product.name}</h3>
              <p className="text-neutral-600 leading-relaxed flex-grow">{product.description}</p>
              <div className="mt-8 pt-6 border-t border-neutral-100">
                <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-accent transition-colors">
                  Learn more <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomSolutions() {
  return (
    <section id="custom" className="py-24 bg-brand relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">Need a custom solution?</h2>
            <p className="text-brand-light text-lg mb-8 text-neutral-300">
              We understand that every organization has unique challenges. Our team of expert engineers is ready to build tailored software that fits your exact requirements.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                'Web & Mobile App Development',
                'Custom ERP & CRM Systems',
                'API Integration & Automation',
                'UI/UX Design & Prototyping'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-3xl shadow-2xl" 
            id="contact"
          >
            <h3 className="text-2xl font-display font-bold text-neutral-900 mb-6">Contact Us</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all resize-none" placeholder="Tell us about your project..."></textarea>
              </div>
              <button className="w-full py-4 bg-brand text-white font-semibold rounded-xl hover:bg-brand-light transition-colors">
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
    <footer className="bg-neutral-950 py-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-brand rounded flex items-center justify-center">
                <Code2 className="text-accent w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl text-white tracking-tight">Aaminah Tech</span>
            </div>
            <p className="text-neutral-400 max-w-sm mb-6">
              Technology you can trust. Empowering the Muslim community with free software and providing top-tier custom solutions for businesses.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#community" className="hover:text-accent transition-colors">Masjid Idara</a></li>
              <li><a href="#community" className="hover:text-accent transition-colors">Madresa Idara</a></li>
              <li><a href="#community" className="hover:text-accent transition-colors">ZakatPay</a></li>
              <li><a href="#business" className="hover:text-accent transition-colors">UmmahConnect</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-neutral-400">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-accent" /> salam@aaminahtech.com</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-accent" /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-accent" /> Global Remote Team</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-neutral-800 text-center md:text-left text-neutral-500 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Aaminah Tech. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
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
