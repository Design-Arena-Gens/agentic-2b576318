import { Award, Briefcase, Clock, Globe, Home, PartyPopper, Scale, ShieldCheck, Truck } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import ContactForm from "../components/ContactForm";

export default function Page() {
  const services = [
    { icon: Home, title: "Home & Repairs", description: "Electrician, plumber, AC service, pest control, deep cleaning ? reliable and quick." },
    { icon: Briefcase, title: "Business Setup", description: "Company registration, GST, MSME, licenses, vendor onboarding ? end-to-end help." },
    { icon: Globe, title: "Digital & Branding", description: "Website, logo, social media, listings, Google Business ? build your digital presence." },
    { icon: Scale, title: "Legal & Finance", description: "Agreements, notary, CA/CS coordination, taxation support ? done properly and on time." },
    { icon: Truck, title: "Logistics & Movers", description: "Local shifting, warehousing, packers & movers ? careful handling, fair pricing." },
    { icon: PartyPopper, title: "Events & Hospitality", description: "Catering, decor, corporate events, staffing ? classy arrangements without stress." },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-hero-texture" />
        <div className="absolute inset-0 opacity-20" style={{background:"radial-gradient(600px 300px at 50% 10%, #E5E4E2, transparent)"}} />
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full silver-border bg-white/5 px-3 py-1.5 text-xs text-white/70">
              <ShieldCheck size={14} className="text-brand-platinum" /> Trusted Local-to-Corporate Service Ecosystem
            </div>
            <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight">
              All Problem, One Solution ? Sahukar Group
            </h1>
            <p className="mt-4 text-lg text-white/75 max-w-2xl">
              From home to business, we solve everything under one trusted name.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-white text-black px-6 py-3 font-semibold hover:opacity-90 transition">
                Connect Me
              </a>
              <a href="#services" className="inline-flex items-center gap-2 rounded-xl silver-gradient silver-border px-6 py-3 font-semibold text-white/90 hover:text-white">
                Explore Services
              </a>
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-white/60 max-w-xl">
              <div className="rounded-lg silver-border bg-white/5 p-3 flex items-center gap-2"><ShieldCheck size={16}/> Verified Partners</div>
              <div className="rounded-lg silver-border bg-white/5 p-3 flex items-center gap-2"><Clock size={16}/> On-time Delivery</div>
              <div className="rounded-lg silver-border bg-white/5 p-3 flex items-center gap-2"><Award size={16}/> Professional Quality</div>
              <div className="rounded-lg silver-border bg-white/5 p-3 flex items-center gap-2"><Globe size={16}/> Pan-India Network</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Services We Offer</h2>
            <p className="text-white/70 mt-2 max-w-2xl">A single reliable partner for personal, household, and business requirements ? with accountability and service-level discipline.</p>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.title} icon={s.icon} title={s.title} description={s.description} />
          ))}
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl silver-border bg-white/[0.02] p-8 sm:p-10 grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <div className="text-sm text-white/60">Founder</div>
            <h3 className="text-2xl font-bold">Krishna Sahukar</h3>
            <p className="text-white/70 mt-3 max-w-2xl">We built Sahukar Group to bring corporate-level service standards to everyday needs ? with one-call convenience, verified partners, and honest pricing. Indore to pan-India, we deliver with responsibility.</p>
          </div>
          <div className="space-y-3">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <div className="text-xs text-white/60">Head Office</div>
              <div className="text-sm">Indore, Madhya Pradesh, India</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <div className="text-xs text-white/60">Tagline</div>
              <div className="text-sm">All Problem, One Solution ? Sahukar Group. Connect Me.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Let?s Connect</h2>
            <p className="text-white/70 mt-2">Share your requirement ? we?ll respond within business hours.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
          <div className="rounded-3xl silver-border bg-white/[0.02] p-6">
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-white/60">Email</span>
                <a href="mailto:connect@sahukargroup.com" className="hover:text-white">connect@sahukargroup.com</a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">Location</span>
                <span>Indore, Madhya Pradesh, India</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">Availability</span>
                <span>Mon?Sat, 9am?7pm IST</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">Network</span>
                <span>Pan-India Partners</span>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-white/60">
              <div className="rounded-lg silver-border bg-white/5 p-3 flex items-center gap-2"><ShieldCheck size={16}/> Trusted Network</div>
              <div className="rounded-lg silver-border bg-white/5 p-3 flex items-center gap-2"><Clock size={16}/> SLA Driven</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
