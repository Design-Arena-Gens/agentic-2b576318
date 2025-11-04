"use client";
import Link from "next/link";
import Logo from "./Logo";
import { Phone, MessageCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-sm border-b border-white/10 bg-black/40">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-8 w-8" />
          <div className="text-sm">
            <span className="font-semibold tracking-wider">SAHUKAR GROUP</span>
            <div className="text-xs text-white/60 -mt-0.5">Indore, Madhya Pradesh</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#founder" className="hover:text-white">Founder</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full silver-gradient silver-border px-4 py-2 text-sm">
            <Phone size={16} /> Connect Me
          </a>
          <a
            href="https://wa.me/0000000000"
            target="_blank"
            rel="noopener"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-sm font-semibold hover:opacity-90 transition"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
