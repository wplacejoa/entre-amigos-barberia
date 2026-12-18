import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, MessagesSquare, Phone, Scissors, Sparkles, Timer } from "lucide-react";
import type { ReactNode, SVGProps } from "react";

import heroImage from "@/assets/barbearia-hero.jpg";
import logoImage from "@/assets/logo-entre-amigos.png";

const WHATSAPP_URL =
  "https://wa.me/5516996292138?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20Barbearia%20Entre%20Amigos";
const INSTAGRAM_URL = "https://www.instagram.com/barbearia_entre_amigoos";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=R.%20Armando%20Ferrarezi%2C%2088%20-%20Centro%2C%20Dumont%20-%20SP%2C%2014120-000";

const TITLE = "Barbearia Entre Amigos | Corte e barba em Dumont - SP";
const DESCRIPTION =
  "Corte, barba e boa conversa no Centro de Dumont. Agende seu horário pelo WhatsApp na Barbearia Entre Amigos.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { name: "Corte Masculino", detail: "Clássico, degradê e tesoura" },
  { name: "Barba Completa", detail: "Modelagem e acabamento" },
  { name: "Combo Corte + Barba", detail: "O serviço completo em uma só visita" },
  { name: "Acabamento", detail: "Pezinho e sobrancelha" },
];

const highlights = [
  {
    icon: MessagesSquare,
    title: "Ambiente de resenha e conforto",
    text: "Um lugar para relaxar, bater papo e sair renovado.",
  },
  {
    icon: Timer,
    title: "Atendimento pontual",
    text: "Horário marcado é horário respeitado.",
  },
  {
    icon: Sparkles,
    title: "Cuidado nos detalhes",
    text: "Acabamento caprichado do começo ao fim.",
  },
];

function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4z" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function SectionHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-none font-bold tracking-tight uppercase sm:text-5xl">
        {children}
      </h2>
    </div>
  );
}

const whatsappButton =
  "inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-whatsapp px-6 text-base font-semibold text-whatsapp-foreground transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const instagramButton =
  "inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-instagram px-6 text-base font-semibold text-brand-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const outlineButton =
  "inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border border-primary/60 px-6 text-base font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-background">
        <img
          src={heroImage}
          alt="Cadeira de barbeiro em couro no interior da barbearia"
          width={1008}
          height={1792}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full bg-background object-cover text-transparent grayscale"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/75 to-background/20" />

        <div className="absolute inset-x-0 top-0">
          <div className="mx-auto w-full max-w-5xl px-5 pt-6 sm:px-8 sm:pt-8">
            <img
              src={logoImage}
              alt="Logo da Barbearia Entre Amigos"
              width={256}
              height={256}
              className="size-20 sm:size-24"
            />
          </div>
        </div>

        <div className="mx-auto w-full max-w-5xl px-5 pt-24 pb-12 sm:px-8 sm:pb-20">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
            <Scissors className="size-4" aria-hidden="true" />
            Dumont · SP
          </p>
          <h1 className="w-fit font-display text-[clamp(2.75rem,13vw,3.75rem)] leading-[0.9] font-bold tracking-tight whitespace-nowrap uppercase sm:text-8xl">
            <span className="block w-fit bg-brand-white px-3 pt-2 pb-4 text-brand-black sm:px-4 sm:pt-3 sm:pb-6">
              Barbearia
            </span>
            <span className="relative -mt-2 block w-fit -rotate-3 border-y-2 border-brand-white bg-brand-black px-3 py-2 text-brand-white sm:-mt-3 sm:px-4 sm:py-3">
              Entre Amigos
            </span>
          </h1>
          <p className="mt-7 max-w-md text-lg text-muted-foreground sm:text-xl">
            Corte, barba e boa conversa no Centro de Dumont
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
            R. Armando Ferrarezi, 88 - Centro
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${whatsappButton} mt-8 w-full sm:w-auto`}
          >
            <WhatsAppIcon className="size-5" />
            Agendar pelo WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section id="servicos" className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHeading eyebrow="O que fazemos">Serviços</SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
              <li
                key={service.name}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-lg border border-border bg-card p-5"
              >
                <span className="font-display text-3xl font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold tracking-wide uppercase">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{service.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="diferenciais" className="bg-card">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionHeading eyebrow="Por que a gente">Diferenciais</SectionHeading>
            <ul className="grid gap-8 sm:grid-cols-3">
              {highlights.map(({ icon: Icon, title, text }) => (
                <li key={title} className="border-l-2 border-primary pl-5">
                  <Icon className="size-7 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-wide uppercase">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="localizacao" className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHeading eyebrow="Onde e quando">Localização e Horários</SectionHeading>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-6">
              <MapPin className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold tracking-wide uppercase">
                Endereço
              </h3>
              <address className="mt-2 text-muted-foreground not-italic">
                R. Armando Ferrarezi, 88 - Centro
                <br />
                Dumont - SP, 14120-000
              </address>
            </div>
            <div className="rounded-lg border border-border bg-card p-6">
              <Clock className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold tracking-wide uppercase">
                Horário
              </h3>
              <dl className="mt-2 space-y-1 text-muted-foreground">
                <div className="flex justify-between gap-4">
                  <dt>Segunda a sexta</dt>
                  <dd className="font-medium text-foreground">8h30 às 20h</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Sábado</dt>
                  <dd className="font-medium text-foreground">7h às 18h</dd>
                </div>
              </dl>
            </div>
          </div>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${outlineButton} mt-6 w-full sm:w-auto`}
          >
            <MapPin className="size-5" aria-hidden="true" />
            Ver no Google Maps
          </a>
        </section>

        <section id="contato" className="bg-card">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionHeading eyebrow="Fale com a gente">Redes sociais e Contato</SectionHeading>
            <a
              href="tel:+5516996292138"
              className="flex items-center gap-3 font-display text-4xl font-bold tracking-tight hover:text-primary sm:text-5xl"
            >
              <Phone className="size-7 shrink-0 text-primary" aria-hidden="true" />
              (16) 99629-2138
            </a>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={instagramButton}
              >
                <InstagramIcon className="size-5" />
                Seguir no Instagram
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={whatsappButton}
              >
                <WhatsAppIcon className="size-5" />
                Agendar pelo WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 pt-8 pb-28 sm:px-8 sm:pb-10">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={logoImage}
              alt=""
              width={256}
              height={256}
              loading="lazy"
              className="size-12 shrink-0"
            />
            <p className="font-display text-lg font-semibold tracking-wide uppercase">
              Barbearia <span className="text-primary">Entre Amigos</span>
            </p>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Barbearia Entre Amigos"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <InstagramIcon className="size-5" />
          </a>
        </div>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:right-6 sm:bottom-6"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
