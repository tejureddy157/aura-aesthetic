import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-white/80 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-gold text-primary-foreground">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="font-display text-2xl text-white">Lumière</span>
            </div>
            <p className="mt-4 max-w-md text-sm text-white/65 leading-relaxed">
              A modern sanctuary for skin, hair, aesthetic and wellness care — designed to help you glow with confidence.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/50">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-gold transition-colors">Reviews</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/50">Contact</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>123 Rose Avenue</li>
              <li>Beverly Hills, CA 90210</li>
              <li>+1 (555) 555-0100</li>
              <li>hello@lumiereclinic.com</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-between text-xs text-white/50">
          <p>© {new Date().getFullYear()} Lumière Beauty & Wellness. All rights reserved.</p>
          <p>Crafted with care.</p>
        </div>
      </div>
    </footer>
  );
}
