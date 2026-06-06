import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import facial from "@/assets/service-facial.jpg";
import wellness from "@/assets/service-wellness.jpg";

const items = [
  { src: g4, alt: "Luxury skincare products", className: "row-span-2" },
  { src: g1, alt: "Golden serum drop" },
  { src: facial, alt: "Facial care", className: "row-span-2" },
  { src: g2, alt: "Spa stones with orchids" },
  { src: g3, alt: "Modern beauty device" },
  { src: wellness, alt: "Wellness scene" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">Gallery</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display text-ink">
            Moments of <em className="text-gradient-gold not-italic">transformation</em>
          </h2>
          <p className="mt-4 text-muted-foreground">A glimpse into our clinic, treatments and results.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {items.map((it, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-2xl shadow-card ${it.className ?? ""}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
