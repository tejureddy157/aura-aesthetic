import serviceFacial from "@/assets/service-facial.jpg";
import serviceHair from "@/assets/service-hair.jpg";
import serviceAesthetic from "@/assets/service-aesthetic.jpg";
import serviceWellness from "@/assets/service-wellness.jpg";
import { ArrowRight } from "lucide-react";

const services = [
  {
    img: serviceFacial,
    tag: "Skin",
    title: "Skin Treatments",
    desc: "Hydra facials, chemical peels, acne and pigmentation care for visibly radiant skin.",
    items: ["Acne Treatment", "Pigmentation", "Hydra Facial", "Chemical Peels", "Skin Brightening"],
  },
  {
    img: serviceHair,
    tag: "Hair",
    title: "Hair Treatments",
    desc: "Restore density and vitality with clinical hair-fall, PRP and regrowth protocols.",
    items: ["Hair Fall Therapy", "PRP Therapy", "Hair Regrowth", "Transplant Consult"],
  },
  {
    img: serviceAesthetic,
    tag: "Aesthetic",
    title: "Aesthetic Treatments",
    desc: "Subtle, natural-looking enhancements with expert injectables and tightening.",
    items: ["Botox", "Dermal Fillers", "Skin Tightening", "Anti-Aging Therapy"],
  },
  {
    img: serviceWellness,
    tag: "Wellness",
    title: "Wellness & Spa",
    desc: "Restore mind and body with curated spa rituals and holistic wellness programs.",
    items: ["Spa Therapy", "Relaxation Programs", "Weight Management", "Nutrition Counseling"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">Our Signature Services</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display text-ink">
            Treatments curated for your <em className="text-gradient-gold not-italic">unique radiance</em>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every protocol is personalized by our specialists using advanced technology and premium products.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-3xl bg-card shadow-card hover:shadow-glow transition-all duration-500"
            >
              <div className="grid sm:grid-cols-5 h-full">
                <div className="sm:col-span-2 relative overflow-hidden aspect-[4/3] sm:aspect-auto">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
                  <span className="absolute top-4 left-4 glass text-ink text-xs font-medium px-3 py-1 rounded-full">
                    {s.tag}
                  </span>
                </div>
                <div className="sm:col-span-3 p-6 md:p-8 flex flex-col">
                  <h3 className="text-2xl font-display text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li key={it} className="text-xs bg-secondary text-foreground/80 px-3 py-1.5 rounded-full">
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary group/cta self-start"
                  >
                    Book consultation
                    <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
