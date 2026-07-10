"use client";

import Image from "next/image";
import { Activity, BatteryCharging, Dumbbell, Flame, Leaf, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";
import { useState } from "react";
import { benefits, flavors, type Flavor } from "@/lib/flavors";

const benefitIcons = [Dumbbell, Activity, ShieldCheck, Flame, Sparkles, BatteryCharging];

export function OxenteLanding() {
  const [activeFlavor, setActiveFlavor] = useState(flavors[0]);

  return (
    <main
      className="min-h-screen overflow-x-hidden bg-[#1E3A29] text-white"
      style={{ "--flavor-color": activeFlavor.color, "--flavor-deep": activeFlavor.deep, "--flavor-accent": activeFlavor.accent } as React.CSSProperties}
    >
      <Hero activeFlavor={activeFlavor} onExplore={() => document.getElementById("lista-de-espera")?.scrollIntoView()} />
      <WaitlistForm />
      <FlavorShowcase activeFlavorId={activeFlavor.id} onSelect={setActiveFlavor} />
      <Benefits />
      <Storytelling />
      <Lifestyle />
      <Comparison />
      <FinalCta activeFlavor={activeFlavor} />
      <SiteFooter />
    </main>
  );
}

function Hero({ onExplore }: { activeFlavor: Flavor; onExplore: () => void }) {
  return (
    <section className="hero-section relative min-h-[760px] overflow-hidden px-5 pb-12 pt-6 md:min-h-screen md:py-12">
      <div className="sertao-texture absolute inset-0" />
      <div className="absolute bottom-0 right-[-22vw] top-24 w-[105%] opacity-45 md:right-[-8vw] md:top-12 md:w-[78%] md:opacity-75 lg:right-[4vw] lg:top-8 lg:w-[58%] lg:opacity-100">
        <Image
          src="/assets/influencer_woman_bg.png"
          alt="Atleta segurando Oxente Whey"
          fill
          className="object-contain object-center opacity-95 drop-shadow-[0_34px_50px_rgba(0,0,0,0.42)]"
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(30,58,41,0.98)_0%,rgba(30,58,41,0.88)_48%,rgba(30,58,41,0.58)_100%)] md:bg-[linear-gradient(90deg,rgba(30,58,41,0.98)_0%,rgba(30,58,41,0.88)_38%,rgba(30,58,41,0.2)_72%,rgba(30,58,41,0.02)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1E3A29] to-transparent" />
      <div className="sun-core absolute left-[42%] top-[38%] h-[72vw] max-h-[420px] min-h-[240px] w-[72vw] min-w-[240px] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E58B1E] opacity-45 shadow-glow md:left-[24%] md:top-[46%] md:h-[36vw] md:max-h-[560px] md:min-h-[280px] md:w-[36vw] md:min-w-[280px] md:max-w-[560px] md:opacity-70" />
      <CactusField />

      <nav className="absolute left-0 right-0 top-0 z-30 mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:py-5">
        <div className="grid h-20 w-20 place-items-center rounded-full border border-white/20 bg-[#F4E7D0] p-2 shadow-2xl shadow-black/25 md:h-28 md:w-28">
          <Image src="/assets/transparent/logo.png" alt="Oxente Whey" width={160} height={160} className="h-full w-full object-contain" priority />
        </div>
        <a href="#sabores" className="rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-black uppercase tracking-[0.2em] backdrop-blur-xl">Sabores</a>
      </nav>

      <div className="relative z-20 mx-auto grid min-h-[720px] w-full max-w-7xl grid-cols-1 items-center pt-28 md:min-h-screen md:pt-20 lg:grid-cols-[0.78fr_1fr]">
        <div className="max-w-4xl">
          <p className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.28em] text-[#F4E7D0] backdrop-blur-md">
            Whey protein brasileiro
          </p>
          <h1 className="max-w-4xl font-display text-[clamp(3rem,12vw,8.2rem)] uppercase leading-[0.96] text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.34)] md:leading-[0.94]">
            Proteina com a forca do Nordeste
          </h1>
          <p className="mt-8 max-w-2xl text-base font-semibold uppercase tracking-[0.26em] text-[#F4E7D0] md:text-xl">
            Energia Natural • 20g de Whey • Zero Acucar
          </p>
          <button onClick={onExplore} className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-[#1E3A29] shadow-2xl shadow-black/30">
            Entrar na lista <Leaf size={18} />
          </button>
        </div>
        <div aria-hidden="true" />
      </div>
    </section>
  );
}

function FlavorShowcase({ activeFlavorId, onSelect }: { activeFlavorId: string; onSelect: (flavor: Flavor) => void }) {
  return (
    <section id="sabores" className="relative z-10">
      {flavors.map((flavor, index) => (
        <article key={flavor.id} className="flavor-panel relative min-h-screen overflow-hidden px-5 py-24" style={{ background: `linear-gradient(135deg, ${flavor.deep}, ${flavor.color})` }}>
          <div className="absolute inset-0 opacity-40 mix-blend-soft-light"><div className="sertao-texture h-full w-full" /></div>
          <Image src={flavor.fruit} alt="" width={900} height={900} className="absolute right-[-12vw] top-1/2 h-[62vw] max-h-[760px] min-h-[320px] w-[62vw] min-w-[320px] max-w-[760px] -translate-y-1/2 object-contain opacity-60" />
          <div className="mx-auto grid min-h-[calc(100vh-12rem)] w-full max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-[1fr_0.58fr]">
            <div className="relative z-10 max-w-3xl">
              <p className="mb-6 text-sm font-black uppercase tracking-[0.32em] text-white/70">Sabor 0{index + 1}</p>
              <h2 className="font-display text-[clamp(4rem,11vw,10rem)] uppercase leading-[0.96]">{flavor.name}</h2>
              <p className="mt-8 max-w-xl text-xl font-bold leading-snug text-white md:text-3xl">{flavor.tagline}</p>
              <p className="mt-5 max-w-md text-base font-medium text-white/72 md:text-lg">{flavor.notes}. 20g de whey em uma bebida pronta para treino, praia, corrida e rotina.</p>
              <button onClick={() => onSelect(flavor)} className={`mt-9 rounded-full border px-6 py-3 text-xs font-black uppercase tracking-[0.22em] backdrop-blur-xl ${activeFlavorId === flavor.id ? "border-white bg-white text-[#1E3A29]" : "border-white/35 bg-white/10 text-white"}`}>
                Ver lata {flavor.name}
              </button>
            </div>
            <Image src={flavor.can} alt={`Lata Oxente Whey sabor ${flavor.name}`} width={700} height={1200} className="relative z-10 mx-auto h-[70vh] max-h-[760px] w-full object-contain drop-shadow-[0_38px_45px_rgba(0,0,0,0.42)]" />
          </div>
        </article>
      ))}
    </section>
  );
}

function Benefits() {
  return (
    <section className="benefits-section relative z-10 bg-[#F4E7D0] px-5 py-24 text-[#1E3A29]">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.32em] text-[#C93131]">Performance limpa</p>
        <h2 className="mt-5 max-w-5xl font-display text-[clamp(3.2rem,7.4vw,7.5rem)] uppercase leading-[0.96]">O que o corpo pede. Com o sabor de casa.</h2>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefitIcons[index];
            return (
              <div key={benefit} className="benefit-tile min-h-56 border border-[#1E3A29]/15 bg-white/55 p-7 shadow-xl shadow-[#5D3A1A]/5 backdrop-blur-xl">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-[#1E3A29] text-[#F4E7D0]"><Icon size={26} /></div>
                <h3 className="mt-8 font-display text-[clamp(2.4rem,4.4vw,3.4rem)] uppercase leading-[0.98]">{benefit}</h3>
                <p className="mt-4 text-sm font-semibold leading-6 text-[#1E3A29]/70">Formulado para energia diaria, recuperacao e praticidade sem excesso.</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Storytelling() {
  return (
    <section className="story-section relative z-10 overflow-hidden bg-[#1E3A29] px-5 py-28 text-[#F4E7D0]">
      <div className="absolute inset-0 opacity-65">
        <div className="absolute bottom-0 left-0 h-1/2 w-full bg-[linear-gradient(160deg,transparent_35%,#5D3A1A_36%,#5D3A1A_48%,transparent_49%),linear-gradient(20deg,transparent_42%,#C93131_43%,#C93131_46%,transparent_47%)]" />
        <div className="absolute bottom-20 left-[14%] h-28 w-44 border-l-[30px] border-r-[30px] border-t-[52px] border-l-transparent border-r-transparent border-t-[#F4E7D0]/35" />
        <div className="absolute right-[10%] top-24 h-72 w-72 rounded-full bg-[#E58B1E]" />
      </div>
      <div className="relative mx-auto max-w-7xl py-20">
        <p className="text-sm font-black uppercase tracking-[0.32em] text-[#E58B1E]">Origem com futuro</p>
        <h2 className="mt-8 max-w-5xl font-display text-[clamp(3.2rem,7.8vw,8rem)] uppercase leading-[0.96]">Do Nordeste para sua rotina.</h2>
        <p className="mt-12 max-w-2xl text-xl font-semibold leading-9 text-white/75">Oxente Whey nasce do contraste: fruta de feira, sol de estrada, treino serio e design global. Uma lata feita para parecer simples na mao e inesquecivel na memoria.</p>
      </div>
    </section>
  );
}

function Lifestyle() {
  return (
    <section className="lifestyle-section relative z-10 overflow-hidden bg-[#080A08] px-5 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_35%,rgba(229,139,30,0.24),transparent_32%),linear-gradient(90deg,rgba(0,0,0,0.88),rgba(0,0,0,0.42))]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.32em] text-[#E58B1E]">Lifestyle fitness</p>
          <h2 className="mt-7 font-display text-[clamp(3.2rem,7.4vw,7.5rem)] uppercase leading-[0.96]">Treino. Praia. Rua. Oxente.</h2>
          <p className="mt-5 max-w-xl text-base font-semibold leading-7 text-white/76 md:mt-8 md:text-xl md:leading-8">Da academia ao pedal, a lata acompanha o ritmo com presenca de campanha global e alma brasileira.</p>
        </div>
        <ProductLineup />
      </div>
    </section>
  );
}

function ProductLineup() {
  return (
    <div className="relative overflow-hidden px-0 py-4 md:py-8">
      <div className="absolute inset-x-6 bottom-6 h-28 rounded-full bg-[#E58B1E]/20 blur-3xl" />
      <Image
        src="/assets/mockup_sf.png"
        alt="Linha de latas Oxente Whey"
        width={1536}
        height={1024}
        className="relative mx-auto w-full max-w-[980px] object-contain drop-shadow-[0_42px_48px_rgba(0,0,0,0.5)]"
      />
      <div className="relative mt-3 flex flex-wrap items-center justify-center gap-3 text-center text-xs font-black uppercase tracking-[0.14em] text-[#F4E7D0]/78 md:gap-5">
        <span>20g Whey</span>
        <span>Zero Acucar</span>
        <span>Com BCAA</span>
        <span>Feito no Nordeste</span>
      </div>
    </div>
  );
}
function Comparison() {
  const rows = [["20g de Whey", "Sim", "Nao", "Varia"], ["Zero Acucar", "Sim", "Raro", "Raro"], ["Frutas brasileiras", "Sim", "Nao", "Nao"], ["Pronto para beber", "Sim", "Sim", "Nem sempre"]];
  return (
    <section className="relative z-10 bg-white px-5 py-28 text-[#1E3A29]">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-5xl font-display text-[clamp(3.2rem,7.4vw,7.5rem)] uppercase leading-[0.96]">Comparacao direta. Sem rodeio.</h2>
        <div className="mt-14 overflow-hidden border border-[#1E3A29]/15">
          <div className="grid grid-cols-4 bg-[#1E3A29] text-xs font-black uppercase tracking-[0.2em] text-white md:text-sm"><div className="p-4 md:p-6">Item</div><div className="p-4 text-[#E58B1E] md:p-6">Oxente Whey</div><div className="p-4 md:p-6">Energetico</div><div className="p-4 md:p-6">Shake</div></div>
          {rows.map((row) => <div key={row[0]} className="grid grid-cols-4 border-t border-[#1E3A29]/12 text-sm font-bold md:text-xl">{row.map((cell, index) => <div key={`${row[0]}-${cell}`} className={`p-4 md:p-6 ${index === 1 ? "bg-[#F4E7D0]" : ""}`}>{cell}</div>)}</div>)}
        </div>
      </div>
    </section>
  );
}

function WaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [optin, setOptin] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function formatBrazilPhone(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 11);

    if (digits.length <= 2) {
      return digits;
    }

    if (digits.length <= 6) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }

    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }

    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  function isValidEmail(value: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }

  function isValidBrazilPhone(value: string) {
    const digits = value.replace(/\D/g, "");
    const normalized = digits.startsWith("55") && digits.length > 11 ? digits.slice(2) : digits;
    const areaCode = Number(normalized.slice(0, 2));

    if (areaCode < 11 || areaCode > 99) {
      return false;
    }

    if (normalized.length === 10) {
      return /^[1-9]{2}[2-5]\d{7}$/.test(normalized);
    }

    if (normalized.length === 11) {
      return /^[1-9]{2}9\d{8}$/.test(normalized);
    }

    return false;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    setMessage("");

    if (name.trim().length < 2) {
      setStatus("error");
      setMessage("Informe seu nome.");
      return;
    }

    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage("Informe um e-mail valido.");
      return;
    }

    if (!isValidBrazilPhone(phone)) {
      setStatus("error");
      setMessage("Informe um telefone brasileiro valido com DDD.");
      return;
    }

    if (!optin) {
      setStatus("error");
      setMessage("Confirme o opt-in para entrar na lista de espera.");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), phone, optin })
      });

      if (!response.ok) {
        throw new Error("Falha no envio");
      }

      setName("");
      setEmail("");
      setPhone("");
      setOptin(false);
      setStatus("success");
      setMessage("Pronto. Voce entrou na lista de espera da Oxente Whey.");
    } catch {
      setStatus("error");
      setMessage("Nao foi possivel enviar agora. Tente novamente em alguns instantes.");
    }
  }

  return (
    <section id="lista-de-espera" className="relative z-10 overflow-hidden bg-[#1E3A29] px-5 py-16 text-white md:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(229,139,30,0.28),transparent_30%),linear-gradient(135deg,rgba(93,58,26,0.55),transparent_42%)]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-[0.84fr_1.16fr] lg:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#E58B1E] md:text-sm md:tracking-[0.32em]">Lancamento nacional</p>
          <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.8rem,10vw,6.8rem)] uppercase leading-[0.98] md:leading-[0.96]">
            Entre na lista de espera.
          </h2>
          <p className="mt-5 max-w-xl text-base font-semibold leading-7 text-white/76 md:mt-8 md:text-xl md:leading-8">
            Seja avisado quando a Oxente Whey for lancada em todo o Brasil. Sem spam, so novidade boa.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="border border-white/15 bg-white/10 p-4 shadow-2xl shadow-black/25 backdrop-blur-xl md:p-8">
          <div className="grid gap-3 md:grid-cols-2 md:gap-4">
            <label className="block md:col-span-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#F4E7D0]">Nome</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full border border-white/15 bg-white px-4 py-3.5 text-base font-bold text-[#1E3A29] outline-none placeholder:text-[#1E3A29]/45 md:py-4"
                placeholder="Seu nome"
                autoComplete="name"
                required
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#F4E7D0]">E-mail</span>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full border border-white/15 bg-white px-4 py-3.5 text-base font-bold text-[#1E3A29] outline-none placeholder:text-[#1E3A29]/45 md:py-4"
                placeholder="voce@email.com"
                type="email"
                autoComplete="email"
                required
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#F4E7D0]">Telefone</span>
              <input
                value={phone}
                onChange={(event) => setPhone(formatBrazilPhone(event.target.value))}
                className="mt-2 w-full border border-white/15 bg-white px-4 py-3.5 text-base font-bold text-[#1E3A29] outline-none placeholder:text-[#1E3A29]/45 md:py-4"
                placeholder="(11) 99999-9999"
                inputMode="tel"
                autoComplete="tel-national"
                required
              />
            </label>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm font-semibold leading-6 text-white/78 md:mt-5">
            <input
              checked={optin}
              onChange={(event) => setOptin(event.target.checked)}
              type="checkbox"
              className="mt-1 h-5 w-5 accent-[#E58B1E]"
              required
            />
            Quero receber avisos sobre o lancamento da Oxente Whey no Brasil por e-mail, telefone ou WhatsApp.
          </label>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-6 inline-flex w-full items-center justify-center gap-3 bg-[#E58B1E] px-6 py-4 text-sm font-black uppercase tracking-[0.16em] text-white shadow-2xl shadow-[#E58B1E]/25 disabled:cursor-not-allowed disabled:opacity-60 md:mt-7 md:px-7 md:py-5 md:tracking-[0.2em]"
          >
            {status === "loading" ? "Enviando..." : "Entrar na lista"}
          </button>

          {message ? (
            <p className={`mt-4 text-sm font-bold ${status === "success" ? "text-[#F4E7D0]" : "text-[#ffb4a8]"}`}>
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
function FinalCta({ activeFlavor }: { activeFlavor: Flavor }) {
  return (
    <section className="cta-section relative z-10 overflow-hidden bg-[#120C08] px-5 py-28 text-center text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--flavor-color),transparent_36%)] opacity-45 blur-2xl" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-[0.72fr_1fr]">
        <Image src={activeFlavor.can} alt={`Lata Oxente Whey sabor ${activeFlavor.name}`} width={700} height={1200} className="mx-auto h-[64vh] max-h-[680px] w-full object-contain drop-shadow-[0_38px_45px_rgba(0,0,0,0.5)]" />
        <div>
          <p className="text-sm font-black uppercase tracking-[0.32em] text-[#F4E7D0]">Chegou sua vez</p>
          <h2 className="mt-6 font-display text-[clamp(3.8rem,8.8vw,8.8rem)] uppercase leading-[0.94]">Beba o Nordeste.</h2>
          <button className="mt-12 inline-flex items-center gap-3 rounded-full bg-[#E58B1E] px-9 py-5 text-sm font-black uppercase tracking-[0.2em] text-white shadow-2xl shadow-[#E58B1E]/30">Comprar <ShoppingBag size={19} /></button>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="relative z-40 flex flex-col gap-5 bg-[#080A08] px-5 py-10 text-sm font-bold text-white/60 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-4"><Image src="/assets/transparent/logo.png" alt="Oxente Whey" width={64} height={64} className="h-12 w-12 rounded-full object-cover" /><p className="font-display text-3xl uppercase text-white">Oxente Whey</p></div>
      <div className="flex flex-wrap gap-5"><a href="https://instagram.com/oxentewhey" target="_blank" rel="noreferrer">@oxentewhey</a><a href="mailto:oxentewhey@gmail.com">oxentewhey@gmail.com</a><a href="#">Politica</a></div>
    </footer>
  );
}

function CactusField() {
  return <div className="pointer-events-none absolute inset-0 z-10"><div className="cactus cactus-left" /><div className="cactus cactus-right" /><div className="cactus cactus-small" /></div>;
}













