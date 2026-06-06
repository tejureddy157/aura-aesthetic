import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-luxe opacity-50" />
      <div className="container relative mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">Book Your Visit</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display text-ink">
            Begin your <em className="text-gradient-gold not-italic">glow journey</em> today
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us about your goals and our specialists will design your personalized plan.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          <div className="lg:col-span-3 bg-card rounded-3xl p-6 md:p-10 shadow-soft">
            {submitted ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-gold grid place-items-center text-primary-foreground text-2xl">✓</div>
                <h3 className="mt-4 font-display text-2xl text-ink">Thank you!</h3>
                <p className="mt-2 text-muted-foreground">We'll reach out within a few hours to confirm your appointment.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="grid sm:grid-cols-2 gap-4"
              >
                <Field label="Full Name" name="name" required />
                <Field label="Mobile Number" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" className="sm:col-span-2" />
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-foreground/70 uppercase tracking-wider">Service Interested In</label>
                  <select className="mt-2 w-full bg-secondary border-0 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40">
                    <option>Hydra Facial</option>
                    <option>Acne Treatment</option>
                    <option>PRP Hair Therapy</option>
                    <option>Botox & Fillers</option>
                    <option>Wellness Program</option>
                    <option>Other</option>
                  </select>
                </div>
                <Field label="Preferred Date" name="date" type="date" />
                <Field label="Preferred Time" name="time" type="time" />
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-foreground/70 uppercase tracking-wider">Message</label>
                  <textarea rows={3} className="mt-2 w-full bg-secondary border-0 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" placeholder="Tell us about your concerns or goals…" />
                </div>
                <button type="submit" className="sm:col-span-2 bg-gradient-gold text-primary-foreground py-3.5 rounded-full font-medium shadow-soft hover:shadow-glow transition-all">
                  Request Appointment
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-2 space-y-4">
            <InfoCard icon={MapPin} title="Visit Us" lines={["123 Rose Avenue, Beverly Hills", "California, 90210"]} />
            <InfoCard icon={Phone} title="Call" lines={["+1 (555) 555-0100", "+1 (555) 555-0199"]} />
            <InfoCard icon={Mail} title="Email" lines={["hello@lumiereclinic.com"]} />
            <InfoCard icon={Clock} title="Hours" lines={["Mon – Sat · 9:00 – 20:00", "Sun · 10:00 – 18:00"]} />

            <div className="bg-card rounded-3xl p-6 shadow-card flex items-center gap-4">
              <span className="text-xs text-muted-foreground">Follow</span>
              <a href="#" aria-label="Instagram" className="grid place-items-center w-10 h-10 rounded-full bg-secondary hover:bg-gradient-gold hover:text-primary-foreground transition-all"><Instagram className="w-4 h-4" /></a>
              <a href="#" aria-label="Facebook" className="grid place-items-center w-10 h-10 rounded-full bg-secondary hover:bg-gradient-gold hover:text-primary-foreground transition-all"><Facebook className="w-4 h-4" /></a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, className = "" }: { label: string; name: string; type?: string; required?: boolean; className?: string; }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="text-xs font-medium text-foreground/70 uppercase tracking-wider">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full bg-secondary border-0 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
      />
    </div>
  );
}

function InfoCard({ icon: Icon, title, lines }: { icon: any; title: string; lines: string[] }) {
  return (
    <div className="bg-card rounded-3xl p-5 shadow-card flex items-start gap-4">
      <span className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-gold text-primary-foreground shrink-0">
        <Icon className="w-5 h-5" />
      </span>
      <div>
        <p className="font-display text-lg text-ink">{title}</p>
        {lines.map((l) => <p key={l} className="text-sm text-muted-foreground">{l}</p>)}
      </div>
    </div>
  );
}
