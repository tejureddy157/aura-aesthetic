import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
      <div className="container mx-auto px-4">
        <nav className={`flex items-center justify-between px-5 py-3 rounded-2xl transition-all duration-500 ${scrolled ? "glass shadow-soft" : "bg-transparent"}`}>
          <a href="#home" className="flex items-center gap-2">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-gold text-primary-foreground shadow-soft">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-ink">Lumière</span>
          </a>
          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-foreground/80 hover:text-primary transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium shadow-soft hover:shadow-glow transition-all">
            Book Now
          </a>
          <button className="md:hidden p-2 rounded-lg hover:bg-muted" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-4 shadow-soft">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm hover:bg-secondary">
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a href="#contact" onClick={() => setOpen(false)} className="block text-center bg-gradient-gold text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium">Book Now</a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
