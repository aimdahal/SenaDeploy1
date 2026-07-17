import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/data/site";
import { Container } from "./ui/Section";
import logo from "@/assets/logo1.jpeg";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_2px_rgba(16,24,40,0.08)]" : ""
      }`}
    >
      {/* Top bar - brand yellow */}
      <div className="relative bg-brand-yellow border-b-2 border-army/20">
        <Container className="flex h-24 items-center justify-between py-3">
          <a href="#home" className="flex items-center gap-4 group">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full overflow-hidden bg-white ring-2 ring-army/30 shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:ring-army/60">
              <img src={logo} alt="Official logo" className="h-full w-full object-cover" />
            </span>
            <div className="min-w-0">
              <div className="font-display font-extrabold text-2xl md:text-3xl leading-tight tracking-tight text-army">
                
                Nepal National Ex - Army Association
              </div>
              {/* <div className="font-display italic text-xs md:text-sm font-medium leading-snug text-primary-dark/80">
                "Dedicated to National Interests and Global Affairs."
              </div> */}
            </div>
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid h-11 w-11 place-items-center rounded-lg text-army hover:bg-army/10 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </Container>
      </div>

      {/* Sub bar with nav links - Army green */}
      <nav className="hidden lg:block bg-army shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <Container className="flex items-center gap-1">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group/link relative px-4 py-2.5 text-sm font-medium text-white/90 hover:text-white transition-colors"
            >
              {n.label}
              <span className="pointer-events-none absolute inset-x-3 bottom-1.5 h-[2px] scale-x-0 bg-brand-yellow transition-transform duration-200 origin-left group-hover/link:scale-x-100" />
            </a>
          ))}
        </Container>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-army overflow-hidden"
          >
            <Container className="py-4 flex flex-col gap-1">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  {n.label}
                </a>
              ))}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
