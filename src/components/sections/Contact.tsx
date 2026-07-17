import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { Container, SectionTitle } from "../ui/Section";
import { contact } from "@/data/site";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const info = [
    { icon: MapPin, label: "Office Address", value: contact.address },
    { icon: Phone, label: "Phone", value: contact.phone },
    { icon: Mail, label: "Email", value: contact.email },
    { icon: Clock, label: "Office Hours", value: contact.hours },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white">
      <Container>
        <SectionTitle
          eyebrow="Get in Touch"
          title="सम्पर्क गर्नुहोस्"
          desc="सदस्यता, सहयोग, वा कुनै जिज्ञासाका लागि हामीलाई सम्पर्क गर्नुहोस्।"
        />

        <div className="mt-14 grid lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-12">
          <div>
            <div className="card-surface p-7 sm:p-8">
              <h3 className="text-xl font-semibold">Organization Information</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                कार्यालय समयमा हामीलाई भेट्न वा फोन गर्न सक्नुहुन्छ।
              </p>

              <div className="mt-7 space-y-5">
                {info.map((it) => (
                  <div key={it.label} className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <it.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {it.label}
                      </div>
                      <div className="mt-0.5 font-medium text-foreground break-words">
                        {it.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl overflow-hidden border border-border aspect-[16/10]">
                <iframe
                  title="Kathmandu Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=85.28%2C27.68%2C85.36%2C27.74&layer=mapnik"
                  className="w-full h-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="card-surface p-7 sm:p-8">
            <h3 className="text-xl font-semibold">Send Us a Message</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              हामी छिट्टै जवाफ फर्काउनेछौं।
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name" required>
                <input required value={form.name} onChange={set("name")} className={inputCls} placeholder="तपाईंको नाम" />
              </Field>
              <Field label="Email" required>
                <input required type="email" value={form.email} onChange={set("email")} className={inputCls} placeholder="you@example.com" />
              </Field>
              <Field label="Phone">
                <input value={form.phone} onChange={set("phone")} className={inputCls} placeholder="+977 …" />
              </Field>
              <Field label="Subject" required>
                <input required value={form.subject} onChange={set("subject")} className={inputCls} placeholder="विषय" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Message" required>
                  <textarea
                    required
                    value={form.message}
                    onChange={set("message")}
                    rows={5}
                    className={`${inputCls} !h-auto py-3 resize-none`}
                    placeholder="तपाईंको सन्देश यहाँ लेख्नुहोस्…"
                  />
                </Field>
              </div>
            </div>

            <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
              Send Message <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </Container>

      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 rounded-xl bg-primary text-white px-5 py-4 shadow-elevated"
          >
            <CheckCircle2 className="h-5 w-5" />
            <div>
              <div className="font-semibold text-sm">Message received</div>
              <div className="text-xs text-white/80">धन्यवाद! हामी छिट्टै सम्पर्क गर्नेछौं।</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

const inputCls =
  "w-full h-11 px-4 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
