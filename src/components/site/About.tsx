import aboutClinic from "@/assets/about-clinic.jpg";
import { Award, Users, Clock, Heart } from "lucide-react";

const stats = [
  { icon: Users, value: "12k+", label: "Happy clients" },
  { icon: Award, value: "25+", label: "Industry awards" },
  { icon: Clock, value: "15", label: "Years experience" },
  { icon: Heart, value: "98%", label: "Satisfaction rate" },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-luxe relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-glow aspect-[4/5]">
              <img
                src={aboutClinic}
                alt="Lumière luxury clinic interior"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden md:block absolute -bottom-6 -right-6 glass rounded-2xl p-5 shadow-soft max-w-[220px]">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-gold text-primary-foreground">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-lg text-ink">Award-winning</p>
                  <p className="text-xs text-muted-foreground">Best Aesthetic Clinic 2024</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">About Lumière</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-display text-ink leading-tight">
              A sanctuary where <em className="text-gradient-gold not-italic">science</em> meets serenity
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Founded with a vision to redefine modern beauty care, Lumière brings together world-class
              specialists, advanced medical technology and a calming, luxurious environment — so every
              visit feels as restorative as it is transformative.
            </p>
            <div className="mt-8 space-y-4">
              <div>
                <h4 className="font-display text-lg text-ink">Our Mission</h4>
                <p className="text-sm text-muted-foreground">Empower confidence through safe, personalized and result-driven beauty care.</p>
              </div>
              <div>
                <h4 className="font-display text-lg text-ink">Our Vision</h4>
                <p className="text-sm text-muted-foreground">To be the most trusted destination for luxury beauty and wellness.</p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-card/70 backdrop-blur rounded-2xl p-4 text-center shadow-card">
                  <s.icon className="w-5 h-5 text-primary mx-auto" />
                  <p className="mt-2 font-display text-2xl text-ink">{s.value}</p>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
