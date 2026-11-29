import { useId, useState } from "react";
import type { PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { homeContent, TIDYCAL_BOOKING_URL, type HomeLocale } from "@/data/homeLocales";
import { trackConversionEvent } from "@/lib/conversionEvents";
import "./elias-author-hero.css";

// Adaptation of the supplied Elias composition: oversized name, cut-out portrait,
// an interactive booklet and a mission note. Uses the site's existing tokens/fonts
// and Motion dependency, and leaves the shared navigation in charge of navigation.
const labels = {
  fr: {
    roles: "Audit / Automatisation / Formation",
    headline: ["L’IA au service", "de votre business."],
    offers: "Carnets de mission",
    open: "Ouvrir le carnet",
    close: "Fermer le carnet",
    previous: "Mission précédente",
    next: "Mission suivante",
    note: "Une note pour demain",
    greeting: "Et si on commençait par…",
    signature: "Du concret. Avec vos équipes.",
    social: "Liens professionnels",
    work: "Réalisations",
    location: "Montpellier · France & Espagne",
  },
  en: {
    roles: "Audit / Automation / Training",
    headline: ["AI that works", "for your business."],
    offers: "Mission notebooks",
    open: "Open the notebook",
    close: "Close the notebook",
    previous: "Previous mission",
    next: "Next mission",
    note: "A note for tomorrow",
    greeting: "What if we started with…",
    signature: "Practical work. With your teams.",
    social: "Professional links",
    work: "Selected work",
    location: "Montpellier · France & Spain",
  },
  es: {
    roles: "Auditoría / Automatización / Formación",
    headline: ["La IA al servicio", "de tu empresa."],
    offers: "Cuadernos de misión",
    open: "Abrir el cuaderno",
    close: "Cerrar el cuaderno",
    previous: "Misión anterior",
    next: "Misión siguiente",
    note: "Una nota para mañana",
    greeting: "¿Y si empezamos por…?",
    signature: "Trabajo concreto. Con tus equipos.",
    social: "Enlaces profesionales",
    work: "Proyectos",
    location: "Montpellier · Francia y España",
  },
} as const;

export default function EliasAuthorHero({ locale = "fr" }: { locale?: HomeLocale }) {
  const content = homeContent[locale];
  const copy = labels[locale];
  const [selected, setSelected] = useState(0);
  const [opened, setOpened] = useState(false);
  const pageId = useId();
  const reduceMotion = useReducedMotion();
  const pointer = useMotionValue(0);
  const drift = useSpring(pointer, { stiffness: 65, damping: 24 });
  const nameX = useTransform(drift, (value) => value * -5);
  const portraitX = useTransform(drift, (value) => value * 9);
  const service = content.services[selected];
  const ServiceIcon = service.icon;
  const prefix = locale === "fr" ? "" : `/${locale}`;

  const movePortrait = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
  };

  const changeMission = (direction: number) => {
    setSelected((current) => (current + direction + content.services.length) % content.services.length);
    setOpened(false);
  };

  return (
    <section
      className="elias-hero"
      aria-labelledby="elias-heading"
      onPointerMove={movePortrait}
      onPointerLeave={() => pointer.set(0)}
    >
      <h1 id="elias-heading" className="sr-only">
        Abel SALAH — {content.eyebrow}
      </h1>
      <div className="elias-stage">
        <motion.div className="elias-name" aria-hidden="true" style={{ x: reduceMotion ? 0 : nameX }}>
          <span className="elias-name-first">ABEL</span>
          <span className="elias-name-last">SALAH</span>
        </motion.div>

        <div className="elias-intro-column">
          <div className="elias-intro">
            <p className="elias-roles label-mono">{copy.roles}</p>
            <h2 className="elias-headline">
              {copy.headline.map((line) => <span key={line}>{line}</span>)}
            </h2>
            <div className="elias-rule" aria-hidden="true" />
            <p className="elias-description">{content.intro}</p>
            <a
              className="elias-booking cta-glow"
              href={TIDYCAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent("book_call_click", `home_hero_${locale}`, TIDYCAL_BOOKING_URL)}
            >
              {content.primaryCta}<ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <p className="elias-booking-note label-mono">{content.ctaNote}</p>
          </div>

          <div className="elias-footer">
            <nav aria-label={copy.social}>
              <a href="https://www.linkedin.com/in/abel-salah/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
              <span aria-hidden="true">/</span>
              <Link to={`${prefix}/work`}>{copy.work} <ArrowUpRight size={13} aria-hidden="true" /></Link>
            </nav>
            <p className="label-mono">{copy.location}</p>
          </div>
        </div>

        <motion.div className="elias-portrait" style={{ x: reduceMotion ? 0 : portraitX }}>
          <img
            src="/lovable-uploads/25c961c5-9b15-45eb-9b03-efab8873db58.webp"
            alt={content.portraitAlt}
            width={1070}
            height={1604}
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>

        <div className="elias-feature">
          <div className="elias-book-frame">
            <button
              type="button"
              className="elias-book-toggle"
              aria-label={`${opened ? copy.close : copy.open} : ${service.title}`}
              aria-expanded={opened}
              aria-controls={pageId}
              onClick={() => setOpened((current) => !current)}
            >
              <span className={`elias-book${opened ? " is-open" : ""}`}>
                <span className="elias-book-page" id={pageId} aria-hidden={!opened}>
                  <span className="label-mono">{service.number} / {content.servicesLabel}</span>
                  <span>{service.bullets.map((bullet) => <span key={bullet}>{bullet}</span>)}</span>
                  <span className="elias-page-signature">Abel SALAH</span>
                </span>
                <span className="elias-book-cover" aria-hidden="true">
                  <span className="elias-cover-top label-mono">{content.servicesLabel} / {service.number}</span>
                  <span className="elias-cover-title">{service.title}</span>
                  <ServiceIcon className="elias-cover-icon" strokeWidth={0.8} />
                  <span className="elias-cover-author label-mono">ABEL SALAH <ArrowUpRight size={14} /></span>
                </span>
              </span>
            </button>
          </div>
          <div className="elias-feature-caption">
            <div aria-live="polite" aria-atomic="true">
              <p className="elias-feature-label label-mono">{copy.offers} / {service.number}</p>
              <Link
                className="elias-service-link"
                to={service.href}
                onClick={() => trackConversionEvent("offer_cta_click", `home_hero_${locale}`, service.href)}
              >
                {service.title}<ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="elias-book-controls">
              <button type="button" onClick={() => changeMission(-1)} aria-label={copy.previous}><ArrowLeft size={16} aria-hidden="true" /></button>
              <button type="button" onClick={() => changeMission(1)} aria-label={copy.next}><ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          </div>
        </div>

        <aside className="elias-note" aria-label={copy.note}>
          <p className="elias-note-eyebrow label-mono">{copy.note}</p>
          <span className="elias-note-monogram" aria-hidden="true">AS</span>
          <p className="elias-note-greeting">{copy.greeting}</p>
          <p key={selected} className="elias-note-message">{content.missionSteps[selected]}<span className="elias-note-caret" aria-hidden="true" /></p>
          <p className="elias-note-signature">Abel.</p>
          <p className="elias-note-footer label-mono">{copy.signature}</p>
        </aside>


      </div>
    </section>
  );
}
