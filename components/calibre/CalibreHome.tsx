"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm, ValidationError } from "@formspree/react";
import { Dial, SEASON_YEARS } from "./Dial";
import { getCalibreCopy, type CalibreCopy } from "@/lib/calibre-copy";
import { getMessages, type HomeMessages } from "@/lib/i18n";
import { getClientLocale, setClientLocale, type AppLocale } from "@/lib/locale";

// Framed so his face sits in the lower half of the aperture, clear of the hands at 10:10.
const HERO_PHOTO = { src: "/images/oleh-attack.jpg", x: 545, y: 110, w: 800, h: 533, scale: 1.12 };
const LOCALES: { id: AppLocale; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "uk", label: "UA" },
  { id: "it", label: "IT" },
];

/* ---------------- Header ---------------- */
const Header: React.FC<{ c: CalibreCopy; locale: AppLocale }> = ({ c, locale }) => {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#movement", label: c.nav.story },
    { href: "#honours", label: c.nav.honours },
    { href: "#seasons", label: c.nav.seasons },
    { href: "#homes", label: c.nav.homes },
    { href: "#gallery", label: c.nav.gallery },
    { href: "/shop", label: c.nav.shop },
    { href: "#partners", label: c.nav.partners },
  ];
  const change = (next: AppLocale) => {
    if (next === locale) return;
    setClientLocale(next);
    window.location.reload();
  };
  return (
    <header className="c17-head">
      <div className="wrap bar">
        <a href="#top" className="c17-mark" aria-label="OP17, home">
          OP<b>17</b>
        </a>
        <nav className="c17-nav" aria-label="Main">
          {links.map((l) =>
            l.href.startsWith("/") ? (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ) : (
              <a key={l.href} href={l.href}>{l.label}</a>
            )
          )}
        </nav>
        <div className="c17-tools">
          <div className="c17-lang" role="group" aria-label="Language">
            {LOCALES.map((l) => (
              <button key={l.id} type="button" aria-pressed={l.id === locale} onClick={() => change(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-line c17-menu" aria-expanded={open} aria-controls="c17-drawer" onClick={() => setOpen((v) => !v)}>
            {open ? c.nav.close : c.nav.menu}
          </button>
        </div>
      </div>
      <div id="c17-drawer" className="c17-drawer" data-open={open}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </div>
    </header>
  );
};

/* ---------------- Hero ---------------- */
const Hero: React.FC<{ c: CalibreCopy }> = ({ c }) => {
  const ring = c.honours.items.map((h) => `${h.name} ×${h.count}`).concat(c.honours.awards.slice(0, 2).map((a) => `${a.count} ${a.name} ${a.years}`)).join("  ·  ") + "  ·";
  const [cal, num] = [c.hero.calibre.replace(/\s*17$/, ""), "17"];
  return (
    <section className="c17-hero" id="top" aria-labelledby="c17-h1">
      <div className="wrap">
        <div className="stage">
          <div>
            <h1 id="c17-h1">
              {c.hero.name}
              <span>
                {cal} <em>{num}</em>
              </span>
            </h1>
            <p className="lede">{c.hero.lede}</p>
            <div className="acts">
              <a className="btn btn-ink" href="#movement">{c.hero.story}</a>
              <Link className="btn btn-line" href="/shop">{c.hero.shop}</Link>
              <a className="btn btn-gold" href="#partners">{c.hero.partners}</a>
            </div>
          </div>
          <div className="dialbox">
            <Dial active={SEASON_YEARS.length - 1} minuteDeg={60} ring={ring} label={c.hero.dialLabel} photo={{ ...HERO_PHOTO, alt: c.hero.photoAlt }} />
          </div>
        </div>
        <div className="c17-caseback" aria-label={c.caseback.label}>
          <dl>
            {c.caseback.items.map((i) => (
              <div key={i.k}>
                <dt>{i.k}</dt>
                <dd className="num">{i.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

/* ---------------- Movement ---------------- */
const Movement: React.FC<{ c: CalibreCopy }> = ({ c }) => (
  <section className="c17-movement" id="movement" aria-labelledby="c17-mv">
    <div className="wrap cols">
      <div>
        <h2 className="sec-title" id="c17-mv">{c.movement.title}</h2>
        {c.movement.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <aside className="c17-spec" aria-label={c.movement.specTitle}>
        <h3>{c.movement.specTitle}</h3>
        <dl>
          {c.movement.spec.map((s) => (
            <div key={s.k}>
              <dt>{s.k}</dt>
              <span className="lead" aria-hidden="true" />
              <dd className="num">{s.v}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  </section>
);

/* ---------------- Honours ---------------- */
const Honours: React.FC<{ c: CalibreCopy }> = ({ c }) => (
  <section className="c17-honours" id="honours" aria-labelledby="c17-hn">
    <div className="wrap">
      <div className="head">
        <h2 className="sec-title" id="c17-hn">{c.honours.title}</h2>
        <p className="sec-intro">{c.honours.intro}</p>
      </div>
      <ul className="c17-reg">
        {c.honours.items.map((h) => (
          <li key={h.name}>
            <span className="n num" aria-hidden="true">{h.count}</span>
            <span className="t">
              <span className="sr-only">{h.count} × </span>
              {h.name}
            </span>
            <span className="y num">{h.years}</span>
          </li>
        ))}
      </ul>
      <div className="c17-awards">
        <h3>{c.honours.awardsTitle}</h3>
        <ul>
          {c.honours.awards.map((a) => (
            <li key={a.name + a.years}>
              <span className="t">{a.count}, {a.name}</span>
              <span className="y num">{a.years}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

/* ---------------- Seasons: the dial turns as you scroll ---------------- */
const Seasons: React.FC<{ c: CalibreCopy }> = ({ c }) => {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLLIElement>("li") ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);
  const item = c.seasons.items[active];
  return (
    <section className="c17-seasons" id="seasons" aria-labelledby="c17-ss">
      <div className="wrap">
        <h2 className="sec-title" id="c17-ss">{c.seasons.title}</h2>
        <p className="sec-intro">{c.seasons.intro}</p>
        <div className="grid">
          <div className="pin">
            <div className="dialbox">
              <Dial active={active} center={item.year} label={`${item.year}: ${item.title}`} />
            </div>
            <div className="now" aria-live="polite">
              <b className="num">{item.year}</b>
              <span>{item.trophy}</span>
            </div>
          </div>
          <ol ref={listRef}>
            {c.seasons.items.map((s, i) => (
              <li key={s.year} data-i={i} data-active={i === active}>
                <span className="y num">{s.year}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

/* ---------------- Perugia chapter: the flame ignites ---------------- */
const Flame: React.FC = () => (
  <svg className="c17-flame" viewBox="0 0 120 160" aria-hidden="true">
    <defs>
      <linearGradient id="c17fl" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#ffb000" />
        <stop offset=".6" stopColor="#ff3b1f" />
        <stop offset="1" stopColor="#c81e12" />
      </linearGradient>
    </defs>
    <path d="M60 4 C70 34 98 50 100 92 C102 130 82 156 60 156 C38 156 18 132 20 98 C22 72 38 62 42 40 C52 56 50 70 58 78 C66 60 56 30 60 4 Z" fill="url(#c17fl)" />
    <path d="M60 70 C66 92 82 100 80 124 C79 142 70 152 60 152 C49 152 40 142 40 126 C40 108 54 100 60 70 Z" fill="#ffd36b" opacity=".9" />
  </svg>
);

const Perugia: React.FC<{ c: CalibreCopy }> = ({ c }) => {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setLit(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="c17-perugia" id="perugia" ref={ref} data-lit={lit} aria-labelledby="c17-pg">
      <div className="wrap cols">
        <div>
          <h2 id="c17-pg">
            <Flame />
            {c.perugia.title}
          </h2>
          {c.perugia.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="fig">
            <b className="num">{c.perugia.figure}</b>
            <span>{c.perugia.figureLabel}</span>
          </div>
        </div>
        <div className="photo">
          <img src="/images/oleh-perugia.jpg" alt={c.perugia.photoAlt} loading="lazy" />
          <small className="credit">{c.credit}</small>
        </div>
      </div>
    </section>
  );
};

/* ---------------- Two homes: dual time ---------------- */
const zoneAngles = (tz: string, now: Date) => {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", minute: "numeric", second: "numeric", hour12: false }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const h = get("hour") % 12, m = get("minute"), s = get("second");
  return { h: h * 30 + m / 2, m: m * 6, s: s * 6, label: `${String(get("hour")).padStart(2, "0")}:${String(m).padStart(2, "0")}` };
};

const Homes: React.FC<{ c: CalibreCopy }> = ({ c }) => {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const zones = [
    { ...c.homes.a, tz: "Europe/Kyiv" },
    { ...c.homes.b, tz: "Europe/Rome" },
  ];
  return (
    <section className="c17-homes" id="homes" aria-labelledby="c17-hm">
      <div className="wrap">
        <h2 className="sec-title" id="c17-hm">{c.homes.title}</h2>
        <p className="sec-intro">{c.homes.intro}</p>
        <div className="c17-zones">
          {zones.map((z) => {
            const a = now ? zoneAngles(z.tz, now) : null;
            return (
              <article className="c17-zone" key={z.city}>
                <Dial active={-1} showYears={false} sweep={false} label={`${z.city}${a ? `, ${a.label}` : ""}`} hourDeg={a?.h ?? 300} minuteDeg={a?.m ?? 60} secondDeg={a?.s ?? 0} />
                <div>
                  <h3>{z.city}</h3>
                  <p className="r">{z.region}</p>
                  <span className="t num" suppressHydrationWarning>{a?.label ?? "—"}</span>
                  <p>{z.text}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="c17-family">
          <figure>
            <img src="/images/plotnytskyi-family.jpg" alt={c.homes.familyAlt} loading="lazy" />
          </figure>
          <blockquote>
            <p>“{c.homes.family}”</p>
            <img src="/images/plotnytskyi-fishing-1.jpg" alt={c.homes.fishingAlt} loading="lazy" />
          </blockquote>
        </div>
      </div>
    </section>
  );
};

/* ---------------- Gallery ---------------- */
const Gallery: React.FC<{ c: CalibreCopy }> = ({ c }) => {
  const strip = useRef<HTMLUListElement>(null);
  const move = (dir: number) => {
    const el = strip.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 520), behavior: "smooth" });
  };
  return (
    <section className="c17-gallery" id="gallery" aria-labelledby="c17-gl">
      <div className="wrap head">
        <h2 className="sec-title" id="c17-gl">{c.gallery.title}</h2>
        <div className="ctrl">
          <button type="button" aria-label="Previous" onClick={() => move(-1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" aria-label="Next" onClick={() => move(1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <ul className="c17-strip" ref={strip} tabIndex={0} aria-label={c.gallery.title}
        onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}>
        {c.gallery.items.map((g) => (
          <li key={g.src}>
            <figure>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <figcaption>{g.alt}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
};

/* ---------------- Shop + Partners ---------------- */
const Shop: React.FC<{ c: CalibreCopy }> = ({ c }) => (
  <section className="c17-shop" aria-labelledby="c17-sh">
    <div className="wrap">
      <div className="row">
        <div>
          <h2 id="c17-sh">{c.shop.title}</h2>
          <p>{c.shop.text}</p>
        </div>
        <Link className="btn btn-ink" href="/shop">{c.shop.cta}</Link>
      </div>
    </div>
  </section>
);

const Partners: React.FC<{ c: CalibreCopy; f: HomeMessages["contact"] }> = ({ c, f }) => {
  const [state, handleSubmit] = useForm("xykdkpen");
  return (
    <section className="c17-partners" id="partners" aria-labelledby="c17-pt">
      <div className="wrap cols">
        <div>
          <h2 className="sec-title" id="c17-pt">{c.partners.title}</h2>
          <p className="sec-intro">{c.partners.text}</p>
          <ul className="for">
            {f.availableFor.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
        <form className="c17-form" onSubmit={handleSubmit} noValidate={false}>
          {state.succeeded ? (
            <div className="done" role="status">
              <h3>{f.successTitle}</h3>
              <p>{f.successMessage}</p>
            </div>
          ) : (
            <>
              <label>
                {f.nameLabel}
                <input type="text" name="name" required autoComplete="name" placeholder={f.namePlaceholder} />
                <ValidationError className="err" field="name" errors={state.errors} prefix={f.nameLabel} />
              </label>
              <label>
                {f.emailLabel}
                <input type="email" name="email" required autoComplete="email" placeholder={f.emailPlaceholder} />
                <ValidationError className="err" field="email" errors={state.errors} prefix={f.emailLabel} />
              </label>
              <label>
                {f.companyLabel}
                <input type="text" name="company" autoComplete="organization" placeholder={f.companyPlaceholder} />
              </label>
              <label>
                {f.typeLabel}
                <select name="cooperation-type" required defaultValue="">
                  <option value="" disabled>{f.typePlaceholder}</option>
                  {f.cooperationTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="full">
                {f.messageLabel}
                <textarea name="message" required placeholder={f.messagePlaceholder} />
                <ValidationError className="err" field="message" errors={state.errors} prefix={f.messageLabel} />
              </label>
              <div className="full">
                <button className="btn btn-ink" type="submit" disabled={state.submitting}>
                  {state.submitting ? c.partners.sending : c.partners.submit}
                </button>
                {state.errors && Object.keys(state.errors).length > 0 && <p className="err" role="alert">{f.errorMessage}</p>}
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
};

/* ---------------- Footer ---------------- */
const Footer: React.FC<{ c: CalibreCopy }> = ({ c }) => (
  <footer className="c17-foot">
    <div className="wrap">
      <span>© {new Date().getFullYear()} · {c.footer.rights}</span>
      <nav aria-label="Footer">
        <a href="https://www.instagram.com/oleh_plotnytskyi/" rel="noopener">Instagram</a>
        <Link href="/shop">{c.nav.shop}</Link>
        <Link href="/privacy">{c.footer.privacy}</Link>
      </nav>
    </div>
  </footer>
);

/* ---------------- Page ---------------- */
export const CalibreHome: React.FC<{ initialLocale?: AppLocale }> = ({ initialLocale = "en" }) => {
  const [locale, setLocale] = useState<AppLocale>(initialLocale);
  useEffect(() => setLocale(getClientLocale()), []);
  const c = getCalibreCopy(locale);
  const contact = getMessages(locale).home.contact;
  return (
    <div className="c17">
      <Header c={c} locale={locale} />
      <main>
        <Hero c={c} />
        <Movement c={c} />
        <Honours c={c} />
        <Seasons c={c} />
        <Perugia c={c} />
        <Homes c={c} />
        <Gallery c={c} />
        <Shop c={c} />
        <Partners c={c} f={contact} />
      </main>
      <Footer c={c} />
    </div>
  );
};
