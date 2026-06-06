import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    img: t1,
    name: "Amara Okonkwo",
    role: "Hydra Facial Client",
    text: "My skin has never felt this soft and radiant. The team is incredibly knowledgeable and the clinic feels like a peaceful retreat.",
  },
  {
    img: t2,
    name: "Priya Sharma",
    role: "Anti-Aging Therapy",
    text: "Subtle, natural results that exceeded my expectations. I finally feel like myself again — only better.",
  },
  {
    img: t3,
    name: "Sofia Martinez",
    role: "PRP Hair Therapy",
    text: "Within 3 months I noticed real regrowth. The personalized plan and follow-ups made all the difference.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">Client Love</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display text-ink">
            Stories of <em className="text-gradient-gold not-italic">confidence reborn</em>
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold text-gold" />
              ))}
            </div>
            <span>4.9 from 1,200+ Google reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <article key={r.name} className="bg-card rounded-3xl p-7 shadow-card hover:shadow-glow transition-shadow relative">
              <Quote className="absolute top-5 right-5 w-8 h-8 text-primary/15" />
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-4 text-foreground/85 leading-relaxed">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-border">
                <img src={r.img} alt={r.name} loading="lazy" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-medium text-ink">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
