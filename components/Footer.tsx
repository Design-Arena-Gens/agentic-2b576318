import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/60">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <Logo className="h-9 w-9" />
            <div className="text-sm text-white/70">All Problem, One Solution ? Sahukar Group. Connect Me.</div>
            <div className="text-xs text-white/50">? {new Date().getFullYear()} Sahukar Group. All rights reserved.</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-white/90 mb-3">Address</div>
            <div className="text-sm text-white/70 space-y-1">
              <p>Indore, Madhya Pradesh, India</p>
              <p>Serving India-wide</p>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-white/90 mb-3">Quick Links</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#founder" className="hover:text-white">Founder</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-white/90 mb-3">Contact</div>
            <div className="text-sm text-white/70 space-y-1">
              <a href="mailto:connect@sahukargroup.com" className="hover:text-white">connect@sahukargroup.com</a>
              <div className="text-white/50">Mon?Sat, 9am?7pm IST</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
