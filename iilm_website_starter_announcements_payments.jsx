import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  CreditCard,
  Megaphone,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ShieldCheck,
  Users,
  ArrowRight,
  Search,
  Star,
  HeartHandshake,
  Moon,
  Sun,
  BookOpen,
  HandHelping,
} from "lucide-react";

// IILM Website Starter (Shia Islamic theme + Muharram mode + Hijri date + Resources)
// Single file React site to preview, then port to Next.js, Webflow, Wix, or WordPress.
// Replace placeholder links with real payment links and real programme details.

const BRAND = {
  name: "IILM",
  tagline: "Community announcements, programmes, and easy giving",
  greeting: "السلام عليكم",
  subGreeting: "بسم الله الرحمن الرحيم",
  city: "Dallas, Texas",
  email: "iilm@iilm.org",
  phone: "(add phone)",
  zelle: "iilm@iilm.org",
  address: "(add address)",
  whatsappInviteLink: "https://example.com/whatsapp-invite",
  donationLink: "https://pymntlink.com/payment-link?token=MGRiYjI3MjMzZTk2ZGE2Zjk1NTc4MmM1NjgyNjdjNmM6OWI3OTgxYjMzNmM3ZjlkMjZhMzg1YmNmNWU1Y2JhY2Y0OTVlMjljNDA5MmI2Nzk0NzM1MWJhNjA4NWM2MmM2NmI2MmQ3NGE2ODNlODU5YjJiZmIxYWM1OWZhNThlY2JhMzc2ODg5YTM5Yjk3YzFmMmI3NjU2NWFlOTAyZTg3Zjk4ZjdjNzZlYzU2MjcwZmYwNmYxODYzOWIxNDExYWFlZDQ4ZWJmYWFiZDY5NWFkNDg0YzBmODQyZTFiZDE2Zjk4Y2JhYmJkYzNhZjNjZjNmYjYwNTJmNGFiOTJmZWY4YmE3NGUxMzVjYTBhMzAxNWY3OTY3ZDA4ZDlkMTEwMmE3MDVkMGNlMzBhNjA2YTViZDgyMmI5NzhkMGNmOWIyNmYxYzgyYjFjZGVjNjcxODIxMTYxM2IyOTA0MDc2Y2U5YWE5MmZlODNjNmI0OGY2ZWY1MDJhNjE4MDcwNzRhMDk0MGViMmM1NzBlYTZkMDUxOGFlYWQ4MGZjOGI0Nzk1Yzcz",
  ticketLink: "https://example.com/tickets",
  livestreamLink: "https://example.com/livestream",
};

const FUNDS = [
  { label: "Operations", hint: "Keep the centre running" },
  { label: "Ramadan Iftars", hint: "Sponsor an iftar" },
  { label: "Education", hint: "Sunday School and youth learning" },
  { label: "Sadaqah", hint: "General charity" },
];

const RESOURCES = [
  {
    title: "Dua Kumayl",
    type: "Dua",
    summary: "Thursday night dua, Arabic with translation and audio.",
    href: "https://example.com/dua-kumayl",
  },
  {
    title: "Dua Tawassul",
    type: "Dua",
    summary: "A beloved supplication for seeking nearness and help.",
    href: "https://example.com/dua-tawassul",
  },
  {
    title: "Ziyarat Ashura",
    type: "Ziyarat",
    summary: "Recited especially in Muharram and throughout the year.",
    href: "https://example.com/ziyarat-ashura",
  },
  {
    title: "Ziyarat Arbaeen",
    type: "Ziyarat",
    summary: "A key ziyarat recited on Arbaeen.",
    href: "https://example.com/ziyarat-arbaeen",
  },
];

const SAMPLE_EVENTS = [
  {
    id: "evt-ramadan",
    title: "Ramadan Community Iftar",
    date: "2026-03-08",
    time: "6:30 PM",
    location: BRAND.address,
    category: "Ramadan",
    featured: true,
    description: "Join us for community iftar, a short reminder, and duas. Sponsorships are welcome.",
    ctaLabel: "Sponsor or Donate",
    ctaHref: BRAND.donationLink,
  },
  {
    id: "evt-majlis",
    title: "Weekly Majlis",
    date: "Every Friday",
    time: "8:30 PM",
    location: BRAND.address,
    category: "Majlis",
    featured: false,
    description: "Recitation, lecture, and ziyarat. Families welcome. Please arrive a bit early for seating.",
    ctaLabel: "View Details",
    ctaHref: "#contact",
  },
  {
    id: "evt-youth",
    title: "Youth Night",
    date: "2026-03-15",
    time: "7:00 PM",
    location: BRAND.address,
    category: "Youth",
    featured: false,
    description: "Discussion circle, volunteering signups, and snacks. Bring a friend and your best questions.",
    ctaLabel: "RSVP or Tickets",
    ctaHref: BRAND.ticketLink,
  },
  {
    id: "evt-wiladat",
    title: "Wiladat Programme",
    date: "2026-03-22",
    time: "7:30 PM",
    location: BRAND.address,
    category: "Wiladat",
    featured: false,
    description: "Community gathering with naats, lecture, and refreshments. Please check announcements for details.",
    ctaLabel: "See Announcements",
    ctaHref: "#announcements",
  },

  // Muharram and Arbaeen sample set
  {
    id: "evt-muharram1",
    title: "Muharram Night 1 Majlis",
    date: "2026-06-18",
    time: "8:45 PM",
    location: BRAND.address,
    category: "Muharram",
    featured: false,
    description: "Majlis, matam, and niyaz. Please see announcements for parking and timing updates.",
    ctaLabel: "Volunteer",
    ctaHref: "#volunteer-muharram",
  },
  {
    id: "evt-muharram10",
    title: "Ashura Programme",
    date: "2026-06-27",
    time: "1:00 PM",
    location: BRAND.address,
    category: "Muharram",
    featured: false,
    description: "Day programme, lecture, and mourning. Families and youth are encouraged to attend.",
    ctaLabel: "Programme details",
    ctaHref: "#announcements",
  },
  {
    id: "evt-arbaeen",
    title: "Arbaeen Gathering",
    date: "2026-08-05",
    time: "8:15 PM",
    location: BRAND.address,
    category: "Arbaeen",
    featured: false,
    description: "Arbaeen majlis and ziyarat, followed by community serving. Sign up to help.",
    ctaLabel: "Volunteer",
    ctaHref: "#volunteer-muharram",
  },
];

const SAMPLE_ANNOUNCEMENTS = [
  {
    id: "ann-1",
    title: "Parking update for this week",
    date: "2026-02-20",
    summary:
      "Please use the overflow area first. Kindly leave accessible spots for elderly and families with small children.",
    priority: "High",
  },
  {
    id: "ann-2",
    title: "Volunteers needed for kitchen and setup",
    date: "2026-02-21",
    summary: "We need help with chairs, sound check, and serving. Message the admin team if you can spare an hour.",
    priority: "High",
  },
  {
    id: "ann-3",
    title: "Online donations are live",
    date: "2026-02-22",
    summary:
      "You can donate online now. Zelle is still available for those who prefer it. Please include a memo for the fund.",
    priority: "Normal",
  },
];

function cn() {
  return Array.prototype.slice.call(arguments).filter(Boolean).join(" ");
}

function isIsoDate(value) {
  if (!value) return false;
  if (value.length !== 10) return false;
  return value[4] === "-" && value[7] === "-";
}

function formatDateMaybe(value) {
  if (!value) return "";
  if (!isIsoDate(value)) return value;
  const dt = new Date(value + "T00:00:00");
  return dt.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function getHijriDateString() {
  // Uses the built in Intl Islamic calendar. Output varies by browser locale.
  try {
    const now = new Date();
    const fmtEn = new Intl.DateTimeFormat("en-u-ca-islamic", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const fmtAr = new Intl.DateTimeFormat("ar-u-ca-islamic", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    return {
      en: fmtEn.format(now),
      ar: fmtAr.format(now),
    };
  } catch (e) {
    return { en: "Hijri date unavailable", ar: "" };
  }
}

const THEMES = {
  normal: {
    name: "Year round",
    bg: "bg-gradient-to-b from-[#06140F] via-[#071A13] to-[#0A1512]",
    nav: "bg-[#05120E]/75",
    surface: "bg-white/6 border-white/10",
    surfaceSolid: "bg-[#0D2018] border-white/10",
    muted: "text-white/70",
    soft: "text-white/55",
    gold: "text-[#E7C97B]",
    primaryBtn: "bg-emerald-500/90 text-[#04110D] hover:bg-emerald-400 focus:ring-emerald-300/50",
    primaryIcon: "bg-emerald-500/90 text-[#04110D]",
    patternGold: "rgba(231,201,123,0.14)",
    patternWhite: "rgba(255,255,255,0.08)",
    patternGlow: "rgba(16,185,129,0.25)",
  },
  muharram: {
    name: "Muharram mode",
    bg: "bg-gradient-to-b from-[#050607] via-[#0B0A0C] to-[#1A0C10]",
    nav: "bg-[#050607]/80",
    surface: "bg-white/6 border-white/10",
    surfaceSolid: "bg-[#120A0E] border-white/10",
    muted: "text-white/70",
    soft: "text-white/55",
    gold: "text-[#E7C97B]",
    primaryBtn: "bg-[#8B1E2D]/90 text-white hover:bg-[#9E2435] focus:ring-white/20",
    primaryIcon: "bg-[#8B1E2D]/90 text-white",
    patternGold: "rgba(231,201,123,0.10)",
    patternWhite: "rgba(255,255,255,0.07)",
    patternGlow: "rgba(139,30,45,0.22)",
  },
};

function Pill(props) {
  const tone = props.tone || "neutral";
  const tones = {
    neutral: "bg-white/10 text-white/80 border border-white/10",
    emerald: "bg-emerald-500/15 text-emerald-100 border border-emerald-400/20",
    amber: "bg-amber-500/15 text-amber-100 border border-amber-400/20",
    rose: "bg-rose-500/15 text-rose-100 border border-rose-400/20",
    indigo: "bg-indigo-500/15 text-indigo-100 border border-indigo-400/20",
  };

  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", tones[tone])}>
      {props.children}
    </span>
  );
}

function Card(props) {
  const theme = props.theme;
  const solid = Boolean(props.solid);
  const glow = "shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_20px_60px_-30px_rgba(14,185,129,0.25)]";
  return (
    <div className={cn("rounded-2xl border shadow-sm backdrop-blur", solid ? theme.surfaceSolid : theme.surface, glow)}>
      {props.children}
    </div>
  );
}

function Button(props) {
  const theme = props.theme;
  const variant = props.variant || "primary";
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition active:scale-[0.99] focus:outline-none focus:ring-2";

  const variants = {
    primary: cn(theme.primaryBtn),
    secondary: "bg-white/10 text-white hover:bg-white/15 border border-white/10 focus:ring-white/20",
    ghost: "bg-transparent text-white hover:bg-white/10 focus:ring-white/20",
  };

  if (props.href) {
    const isExternal = props.href.indexOf("http") === 0;
    return (
      <a
        className={cn(base, variants[variant])}
        href={props.href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        onClick={props.onClick}
      >
        {props.children}
        {isExternal ? <ExternalLink className="h-4 w-4" /> : null}
      </a>
    );
  }

  return (
    <button className={cn(base, variants[variant])} onClick={props.onClick}>
      {props.children}
    </button>
  );
}

function Section(props) {
  const Icon = props.icon;
  const theme = props.theme;
  return (
    <section id={props.id} className="scroll-mt-24">
      <div className="mb-4 flex items-start gap-3">
        <div className="rounded-2xl bg-white/10 p-3 border border-white/10">
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">{props.title}</h2>
          {props.subtitle ? <p className={cn("mt-1 text-sm", theme.muted)}>{props.subtitle}</p> : null}
        </div>
      </div>
      {props.children}
    </section>
  );
}

function GeometricPattern(props) {
  const theme = props.theme;
  const svg = encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='420' height='420' viewBox='0 0 420 420'>" +
      "<defs>" +
      "<pattern id='p' width='84' height='84' patternUnits='userSpaceOnUse'>" +
      "<path d='M42 6 L78 42 L42 78 L6 42 Z' fill='none' stroke='" +
      theme.patternGold +
      "' stroke-width='1'/>" +
      "<path d='M42 18 L66 42 L42 66 L18 42 Z' fill='none' stroke='" +
      theme.patternWhite +
      "' stroke-width='1'/>" +
      "<circle cx='42' cy='42' r='2' fill='" +
      theme.patternGold +
      "'/>" +
      "</pattern>" +
      "<radialGradient id='g' cx='50%' cy='35%' r='70%'>" +
      "<stop offset='0%' stop-color='" +
      theme.patternGlow +
      "'/>" +
      "<stop offset='60%' stop-color='rgba(0,0,0,0)'/>" +
      "</radialGradient>" +
      "</defs>" +
      "<rect width='100%' height='100%' fill='url(#p)'/>" +
      "<rect width='100%' height='100%' fill='url(#g)'/>" +
      "</svg>"
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-80"
      style={{ backgroundImage: "url(data:image/svg+xml," + svg + ")", backgroundSize: "420px 420px" }}
    />
  );
}

function TopNav(props) {
  const theme = props.theme;
  const hijri = props.hijri;

  const items = [
    { key: "home", label: "Home" },
    { key: "announcements", label: "Announcements" },
    { key: "events", label: "Programmes" },
    { key: "muharram", label: "Muharram and Arbaeen" },
    { key: "resources", label: "Duas and Ziyarat" },
    { key: "donate", label: "Donate" },
    { key: "contact", label: "Contact" },
  ];

  return (
    <div className={cn("sticky top-0 z-40 border-b border-white/10 backdrop-blur", theme.nav)}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className={cn("flex h-10 w-10 items-center justify-center rounded-2xl", theme.primaryIcon)}>
            <span className="text-sm font-black">{BRAND.name}</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold text-white">{BRAND.name}</div>
            <div className="text-xs text-white/55">{BRAND.city}</div>
            <div className="hidden sm:block text-[11px] text-white/55">
              <span className="mr-2">{hijri.en}</span>
              <span className="opacity-80">{hijri.ar}</span>
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-1 md:flex">
          {items.map(function (it) {
            const isActive = props.active === it.key;
            return (
              <button
                key={it.key}
                className={cn(
                  "rounded-2xl px-3 py-2 text-sm font-semibold transition",
                  isActive ? "bg-white/10 text-white border border-white/10" : "text-white/80 hover:bg-white/10"
                )}
                onClick={function () {
                  props.setActive(it.key);
                  const el = document.getElementById(it.key);
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                {it.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            className="hidden sm:inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/85 hover:bg-white/10"
            onClick={props.toggleSeason}
            title="Toggle Muharram theme"
          >
            {props.mode === "muharram" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            {props.mode === "muharram" ? "Muharram mode" : "Year round"}
          </button>

          <Button theme={theme} href={BRAND.donationLink}>
            <HeartHandshake className="h-4 w-4" />
            Give
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function IILMWebsiteStarter() {
  const [active, setActive] = useState("home");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("normal");

  const theme = mode === "muharram" ? THEMES.muharram : THEMES.normal;
  const hijri = getHijriDateString();

  const announcements = useMemo(
    function () {
      const q = query.trim().toLowerCase();
      if (!q) return SAMPLE_ANNOUNCEMENTS;
      return SAMPLE_ANNOUNCEMENTS.filter(function (a) {
        return a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q);
      });
    },
    [query]
  );

  const featuredEvent = SAMPLE_EVENTS.find(function (e) {
    return e.featured;
  }) || SAMPLE_EVENTS[0];

  const muharramEvents = SAMPLE_EVENTS.filter(function (e) {
    return e.category === "Muharram" || e.category === "Arbaeen";
  });

  function toggleSeason() {
    setMode(function (prev) {
      return prev === "muharram" ? "normal" : "muharram";
    });
  }

  return (
    <div className={cn("min-h-screen", theme.bg)}>
      <TopNav active={active} setActive={setActive} theme={theme} hijri={hijri} mode={mode} toggleSeason={toggleSeason} />

      <header id="home" className="relative mx-auto max-w-6xl px-4 py-10">
        <GeometricPattern theme={theme} />

        <div className="relative grid gap-6 lg:grid-cols-2 lg:items-center">
          <div>
            <Pill tone="amber">{BRAND.subGreeting}</Pill>
            <div className="mt-4">
              <div className={cn("text-sm font-semibold", theme.gold)}>{BRAND.greeting}</div>
              <h1 className="mt-2 text-3xl font-black leading-tight text-white sm:text-4xl">{BRAND.tagline}</h1>
            </div>

            <p className={cn("mt-4 max-w-xl text-base", theme.muted)}>
              A calm, reliable hub for the community. Announcements stay current, programmes are easy to find, and giving is
              simple and secure.
              <span className="opacity-90"> </span>
              {mode === "muharram"
                ? "Muharram mode is on: a more solemn palette, with Muharram and Arbaeen details front and centre."
                : "Switch to Muharram mode when the season comes, so the site matches the tone without losing clarity."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                theme={theme}
                href="#events"
                onClick={function (e) {
                  e.preventDefault();
                  setActive("events");
                  const el = document.getElementById("events");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <CalendarDays className="h-4 w-4" />
                View programmes
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button theme={theme} variant="secondary" href={BRAND.whatsappInviteLink}>
                <Users className="h-4 w-4" />
                Join WhatsApp
              </Button>
              <Button theme={theme} variant="secondary" href={BRAND.livestreamLink}>
                <ExternalLink className="h-4 w-4" />
                Livestream
              </Button>
              <button
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85 hover:bg-white/10 sm:hidden"
                onClick={toggleSeason}
              >
                {mode === "muharram" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                Toggle theme
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <Card theme={theme}>
                <div className="p-4">
                  <div className={cn("text-xs font-semibold", theme.soft)}>Giving</div>
                  <div className="mt-1 text-sm font-bold text-white">One click donate</div>
                  <div className={cn("mt-2 text-xs", theme.muted)}>Card, Apple Pay, Google Pay, and optional recurring.</div>
                </div>
              </Card>
              <Card theme={theme}>
                <div className="p-4">
                  <div className={cn("text-xs font-semibold", theme.soft)}>Announcements</div>
                  <div className="mt-1 text-sm font-bold text-white">Always current</div>
                  <div className={cn("mt-2 text-xs", theme.muted)}>Searchable updates with priority flags.</div>
                </div>
              </Card>
              <Card theme={theme}>
                <div className="p-4">
                  <div className={cn("text-xs font-semibold", theme.soft)}>Seasonal</div>
                  <div className="mt-1 text-sm font-bold text-white">Muharram ready</div>
                  <div className={cn("mt-2 text-xs", theme.muted)}>Toggle a solemn theme and spotlight key nights.</div>
                </div>
              </Card>
            </div>
          </div>

          <div>
            <Card theme={theme} solid>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <Pill tone="emerald">Featured programme</Pill>
                    <h3 className="mt-3 text-lg font-extrabold text-white">{featuredEvent.title}</h3>
                    <div className={cn("mt-2 space-y-1 text-sm", theme.muted)}>
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4" />
                        <span>{formatDateMaybe(featuredEvent.date)} at {featuredEvent.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{featuredEvent.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <div className="rounded-2xl bg-white/8 p-4 text-center border border-white/10">
                      <div className={cn("text-xs font-semibold", theme.soft)}>Quick donate</div>
                      <div className="mt-1 text-sm font-black text-white">Zelle</div>
                      <div className={cn("mt-1 text-xs", theme.muted)}>{BRAND.zelle}</div>
                    </div>
                  </div>
                </div>

                <p className={cn("mt-4 text-sm", theme.muted)}>{featuredEvent.description}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button theme={theme} href={featuredEvent.ctaHref}>
                    <CreditCard className="h-4 w-4" />
                    {featuredEvent.ctaLabel}
                  </Button>
                  <Button theme={theme} variant="secondary" href="#announcements">
                    <Megaphone className="h-4 w-4" />
                    Latest announcements
                  </Button>
                  <Button theme={theme} variant="secondary" href="#muharram">
                    <Moon className="h-4 w-4" />
                    Muharram and Arbaeen
                  </Button>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 text-white" />
                    <div>
                      <div className="text-sm font-bold text-white">Secure payments</div>
                      <div className={cn("mt-1 text-xs", theme.muted)}>
                        Hosted checkout links keep payment details off the website.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start gap-3">
                    <Star className="mt-0.5 h-5 w-5 text-amber-200" />
                    <div>
                      <div className="text-sm font-bold text-white">Hijri date in the header</div>
                      <div className={cn("mt-1 text-xs", theme.muted)}>
                        The site shows today’s Hijri date automatically (browser supported).
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 pb-16">
        <Section theme={theme} id="announcements" title="Announcements" subtitle="One source of truth for the community." icon={Megaphone}>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/5 py-2 pl-10 pr-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-white/25"
                placeholder="Search announcements"
                value={query}
                onChange={function (e) {
                  setQuery(e.target.value);
                }}
              />
            </div>
            <div className={cn("text-xs", theme.soft)}>Tip: Pin parking changes, programme updates, and urgent appeals.</div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {announcements.map(function (a) {
              return (
                <Card key={a.id} theme={theme}>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-extrabold text-white">{a.title}</div>
                        <div className={cn("mt-1 text-xs", theme.soft)}>{formatDateMaybe(a.date)}</div>
                      </div>
                      {a.priority === "High" ? <Pill tone="rose">High</Pill> : <Pill>Normal</Pill>}
                    </div>
                    <p className={cn("mt-3 text-sm", theme.muted)}>{a.summary}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </Section>

        <Section theme={theme} id="events" title="Programmes and events" subtitle="Majlis, Ramadan, Wiladat, youth, and community gatherings." icon={CalendarDays}>
          <div className="grid gap-4 lg:grid-cols-3">
            {SAMPLE_EVENTS.filter(function (e) {
              return e.category !== "Muharram" && e.category !== "Arbaeen";
            }).map(function (e) {
              return (
                <Card key={e.id} theme={theme}>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <Pill tone={e.featured ? "emerald" : "neutral"}>{e.category}</Pill>
                      {e.featured ? <Pill tone="amber">Featured</Pill> : null}
                    </div>
                    <div className="mt-3 text-base font-extrabold text-white">{e.title}</div>
                    <div className={cn("mt-2 space-y-1 text-xs", theme.muted)}>
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4" />
                        <span>{formatDateMaybe(e.date)} at {e.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{e.location}</span>
                      </div>
                    </div>
                    <p className={cn("mt-3 text-sm", theme.muted)}>{e.description}</p>
                    <div className="mt-4">
                      <Button theme={theme} href={e.ctaHref}>
                        {e.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </Section>

        <Section theme={theme} id="muharram" title="Muharram and Arbaeen" subtitle="Dedicated schedule, announcements, and volunteer signups for the season." icon={Moon}>
          <div className="grid gap-4 lg:grid-cols-3">
            {muharramEvents.map(function (e) {
              return (
                <Card key={e.id} theme={theme}>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <Pill tone={e.category === "Arbaeen" ? "indigo" : "rose"}>{e.category}</Pill>
                      <Pill tone="amber">Season</Pill>
                    </div>
                    <div className="mt-3 text-base font-extrabold text-white">{e.title}</div>
                    <div className={cn("mt-2 space-y-1 text-xs", theme.muted)}>
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4" />
                        <span>{formatDateMaybe(e.date)} at {e.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{e.location}</span>
                      </div>
                    </div>
                    <p className={cn("mt-3 text-sm", theme.muted)}>{e.description}</p>
                    <div className="mt-4">
                      <Button theme={theme} href={e.ctaHref}>
                        <HandHelping className="h-4 w-4" />
                        {e.ctaLabel}
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Card theme={theme}>
              <div className="p-5">
                <div className="text-sm font-extrabold text-white">Season calendar view (simple)</div>
                <div className={cn("mt-2 text-sm", theme.muted)}>
                  In production, this can be a real calendar that syncs with Google Calendar. For now, it is a clear list of key nights.
                </div>
                <div className="mt-4 space-y-3">
                  {muharramEvents.map(function (e) {
                    return (
                      <div key={e.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-bold text-white">{e.title}</div>
                            <div className={cn("mt-1 text-xs", theme.muted)}>
                              {formatDateMaybe(e.date)} at {e.time}
                            </div>
                          </div>
                          <Pill tone={e.category === "Arbaeen" ? "indigo" : "rose"}>{e.category}</Pill>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>

            <Card theme={theme}>
              <div className="p-5" id="volunteer-muharram">
                <div className="text-sm font-extrabold text-white">Volunteer signup (Muharram and Arbaeen)</div>
                <p className={cn("mt-2 text-sm", theme.muted)}>
                  In a real build, this submits to email, Google Form, Airtable, or a CRM. For now it is a demo.
                </p>

                <form
                  className="mt-4 space-y-3"
                  onSubmit={function (e) {
                    e.preventDefault();
                    alert("Volunteer form submitted (demo). Hook this to Google Forms, Airtable, or a backend.");
                  }}
                >
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/45 outline-none focus:border-white/25"
                    placeholder="Full name"
                    required
                  />
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/45 outline-none focus:border-white/25"
                    placeholder="Email or phone"
                    required
                  />
                  <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/25">
                    <option>Kitchen and serving</option>
                    <option>Parking and crowd flow</option>
                    <option>Audio and video</option>
                    <option>Kids programme support</option>
                    <option>Youth team</option>
                    <option>General volunteer</option>
                  </select>
                  <Button theme={theme}>
                    <HandHelping className="h-4 w-4" />
                    Submit
                  </Button>
                </form>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-bold text-white">Helpful note</div>
                  <div className={cn("mt-1 text-xs", theme.muted)}>
                    During Muharram, the easiest wins are: parking signage, water stations, and a clear serving rota.
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        <Section theme={theme} id="resources" title="Duas and Ziyarat" subtitle="Simple links to key duas and ziyarat for easy access." icon={BookOpen}>
          <div className="grid gap-4 lg:grid-cols-4">
            {RESOURCES.map(function (r) {
              return (
                <Card key={r.title} theme={theme}>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <Pill tone={r.type === "Ziyarat" ? "indigo" : "emerald"}>{r.type}</Pill>
                      <Pill tone="amber">Resource</Pill>
                    </div>
                    <div className="mt-3 text-base font-extrabold text-white">{r.title}</div>
                    <p className={cn("mt-2 text-sm", theme.muted)}>{r.summary}</p>
                    <div className="mt-4">
                      <Button theme={theme} variant="secondary" href={r.href}>
                        Open
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm font-bold text-white">Make this genuinely useful</div>
            <div className={cn("mt-2 text-sm", theme.muted)}>
              When you are ready, replace the placeholder links with your preferred sources, and add: PDF, audio, and translation toggles.
            </div>
          </div>
        </Section>

        <Section theme={theme} id="donate" title="Donate and pay online" subtitle="Secure checkout, clear funds, and straightforward receipts." icon={CreditCard}>
          <div className="grid gap-4 lg:grid-cols-3">
            <Card theme={theme}>
              <div className="p-5">
                <div className="text-sm font-extrabold text-white">Online giving</div>
                <div className={cn("mt-2 text-sm", theme.muted)}>
                  Use a hosted checkout page so payments stay secure and low hassle.
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button theme={theme} href={BRAND.donationLink}>Donate online</Button>
                  <Button theme={theme} variant="secondary" href={"mailto:" + BRAND.email + "?subject=Donation%20receipt%20request"}>
                    Email receipt
                  </Button>
                </div>
              </div>
            </Card>

            <Card theme={theme}>
              <div className="p-5">
                <div className="text-sm font-extrabold text-white">Zelle option</div>
                <div className={cn("mt-2 text-sm", theme.muted)}>Prefer Zelle. Use</div>
                <div className="mt-3 rounded-2xl bg-white/5 p-4 border border-white/10">
                  <div className={cn("text-xs", theme.soft)}>Zelle to</div>
                  <div className="mt-1 text-sm font-black text-white">{BRAND.zelle}</div>
                  <div className={cn("mt-2 text-xs", theme.muted)}>Add a memo like: Operations, Ramadan Iftar, Education.</div>
                </div>
              </div>
            </Card>

            <Card theme={theme}>
              <div className="p-5">
                <div className="text-sm font-extrabold text-white">Tickets and RSVP</div>
                <div className={cn("mt-2 text-sm", theme.muted)}>
                  Use one link for tickets. Works for paid dinners, classes, and special events.
                </div>
                <div className="mt-4">
                  <Button theme={theme} href={BRAND.ticketLink}>RSVP or Tickets</Button>
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm font-bold text-white">Suggested funds</div>
            <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FUNDS.map(function (f) {
                return (
                  <div key={f.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-sm font-extrabold text-white">{f.label}</div>
                    <div className={cn("mt-1 text-xs", theme.muted)}>{f.hint}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </Section>

        <Section theme={theme} id="contact" title="Contact" subtitle="Reach us, volunteer, and find the location." icon={Phone}>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card theme={theme}>
              <div className="p-5">
                <div className="text-sm font-extrabold text-white">Get in touch</div>
                <div className={cn("mt-3 space-y-2 text-sm", theme.muted)}>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <a className="font-semibold text-white" href={"mailto:" + BRAND.email}>
                      {BRAND.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{BRAND.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{BRAND.address}</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <Button theme={theme} variant="secondary" href={BRAND.whatsappInviteLink}>
                    Join WhatsApp
                  </Button>
                  <Button theme={theme} variant="secondary" href={BRAND.livestreamLink}>
                    Livestream
                  </Button>
                </div>
              </div>
            </Card>

            <Card theme={theme}>
              <div className="p-5">
                <div className="text-sm font-extrabold text-white">General volunteer form (placeholder)</div>
                <p className={cn("mt-2 text-sm", theme.muted)}>Use this for year round volunteers outside Muharram season.</p>

                <form
                  className="mt-4 space-y-3"
                  onSubmit={function (e) {
                    e.preventDefault();
                    alert("Form submitted (demo). Hook this to Google Forms, Airtable, or a backend.");
                  }}
                >
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/45 outline-none focus:border-white/25"
                    placeholder="Full name"
                    required
                  />
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/45 outline-none focus:border-white/25"
                    placeholder="Email or phone"
                    required
                  />
                  <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/25">
                    <option>Setup and logistics</option>
                    <option>Kitchen and serving</option>
                    <option>Audio and video</option>
                    <option>Kids programme</option>
                    <option>Youth support</option>
                    <option>General volunteer</option>
                  </select>
                  <Button theme={theme}>Submit</Button>
                </form>
              </div>
            </Card>
          </div>
        </Section>

        <footer className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-bold text-white">{BRAND.name}</div>
              <div className="mt-1 text-xs text-white/55">Copyright {new Date().getFullYear()} {BRAND.name}. All rights reserved.</div>
            </div>
            <div className="text-xs text-white/55">Built to be simple, fast, and easy to update. Elegant is nice. Updated is essential.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}
