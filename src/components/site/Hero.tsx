import heroSpa from "@/assets/hero-spa.jpg";
import { Calendar, MessageCircle, Sparkles, ShieldCheck, Award, HeartPulse } from "lucide-react";

const features = [
  { icon: Sparkles, label: "AI Consultation" },
  { icon: ShieldCheck, label: "Certified Specialists" },
  { icon: Award, label: "Advanced Technology" },
  { icon: HeartPulse, label: "Personalized Care" },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden">
      <img
        src={heroSpa}
        alt="Luxury beauty clinic treatment room"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-gradient-to-br from-blush/30 via-transparent to-lavender/30 mix-blend-soft-light" />

      <div className="container relative mx-auto px-4 z-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] text-white shadow-soft">
            <Sparkles className="w-3.5 h-3.5" /> Premium Beauty & Wellness
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-display font-medium text-white leading-[1.05]">
            Transform Your Beauty With{" "}
            <span className="italic text-gradient-gold">Advanced Care</span> &{" "}
            <span className="italic">Personalized Wellness</span>
          </h1>
          <p className="mt-6 text-base md:text-lg text-white/85 max-w-xl leading-relaxed">
            Experience world-class skin rejuvenation, hair therapy, aesthetic treatments and holistic wellness — designed by certified specialists for results you can feel.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-gradient-gold text-primary-foreground px-7 py-3.5 rounded-full font-medium shadow-glow hover:scale-[1.02] transition-transform">
              <Calendar className="w-4 h-4" /> Book Appointment
            </a>
            <a
              href="https://wa.me/15555555555?text=Hi%2C%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 glass text-white px-7 py-3.5 rounded-full font-medium hover:bg-white/20 transition-all"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
          </div>

          <ul className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl">
            {features.map((f) => (
              <li key={f.label} className="glass rounded-2xl p-4 flex items-center gap-3 text-white">
                <span className="grid place-items-center w-9 h-9 rounded-lg bg-white/15">
                  <f.icon className="w-4 h-4" />
                </span>
                <span className="text-sm font-medium">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-xs tracking-[0.3em] uppercase animate-float">
        Scroll
      </div>
    </section>
  );
}
