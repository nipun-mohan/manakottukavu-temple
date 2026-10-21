"use client";

import { useEffect, useState } from "react";
import { defaultOfferings, formatPrice, type Offering } from "../lib/offerings";

const facebookUrl = "https://www.facebook.com/people/%E0%B4%AE%E0%B4%A8%E0%B4%95%E0%B5%8D%E0%B4%95%E0%B5%8B%E0%B4%9F%E0%B5%8D%E0%B4%9F%E0%B5%81%E0%B4%95%E0%B4%BE%E0%B4%B5%E0%B5%8D-%E0%B4%AE%E0%B5%81%E0%B4%B3%E0%B5%8D%E0%B4%B3%E0%B5%82%E0%B5%BC%E0%B4%95%E0%B5%8D%E0%B4%95%E0%B4%B0/100089469818723/";

const legacyOfferings = [
  ["Valiya Shakteyam (Kalasham)", "വലിയ ശാക്തേയം (കലശം)", "₹2,800"], ["Shakteyam (Kalasham)", "ശാക്തേയം (കലശം)", "₹500"],
  ["Maha Guruthi Pooja", "മഹാ ഗുരുതിപൂജ", "₹3,000"], ["Vilakku", "വിളക്ക്", "₹10"], ["Ghee Lamp", "നെയ്യ് വിളക്ക്", "₹25"],
  ["Garland", "മാല", "₹10"], ["Pushpanjali", "പുഷ്പാഞ്ജലി", "₹10"], ["Raktha Pushpanjali", "രക്ത പുഷ്പാഞ്ജലി", "₹15"],
  ["Mangalya Pushpanjali", "മംഗല്യ പുഷ്പാഞ്ജലി", "₹15"], ["Shathrusamhara Pushpanjali", "ശത്രുസംഹാര പുഷ്പാഞ്ജലി", "₹50"],
  ["Guruthi Pushpanjali", "ഗുരുതി പുഷ്പാഞ്ജലി", "₹50"], ["Muttirakkal", "മുട്ടിറക്കൽ", "₹10", "Please bring a coconut", "ഒരു തേങ്ങ കൊണ്ടുവരണം"],
  ["Kumkumarchana", "കുങ്കുമാർച്ചന", "₹25"], ["Poomoodal", "പൂമൂടൽ", "₹1,000"], ["Lighting the Deepastambham", "ദീപസ്തംഭം തെളിയിക്കൽ", "₹150"],
  ["Malar Nivedyam", "മലർ നിവേദ്യം", "₹25"], ["Thrimadhuram", "ത്രിമധുരം", "₹25"], ["Jaggery Payasam", "ശർക്കര പായസം", "₹50"],
  ["Kadum Payasam", "കടുംപായസം", "₹100"], ["Milk Payasam", "പാൽപായസം", "₹70"], ["Vella Nivedyam", "വെള്ള നിവേദ്യം", "₹15"],
  ["Niramala", "നിറമാല", "₹500"], ["Chuttu Vilakku", "ചുറ്റുവിളക്ക്", "₹1,500"], ["Bhagavathi Seva", "ഭഗവത്‌സേവ", "₹150"],
  ["Choroonu", "ചോറൂണ്", "₹50"], ["Vivaham", "വിവാഹം", "₹150"], ["Nel Para", "നെൽ പറ", "₹250"],
  ["Thiruvudayada Charthal", "തിരുവുടയാട ചാർത്തൽ", "₹50"], ["Vehicle Pooja", "വാഹന പൂജ", "₹50"], ["Ezhuthiniruthal", "എഴുത്തിനിരുത്തൽ", "₹50"],
  ["Kalabhabhishekam", "കളഭാഭിഷേകം", "₹25"], ["Palabhishekam", "പാലഭിഷേകം", "₹25"], ["Honey Abhishekam", "തേൻ അഭിഷേകം", "₹100"],
  ["Kali Sahasranamarchana", "കാളി സഹസ്രനാമാർച്ചന", "₹100"], ["Tender Coconut Abhishekam", "ഇളനീർ അഭിഷേകം", "₹10", "Please bring a tender coconut", "ഇളനീർ കൊണ്ടുവരണം"],
  ["Turmeric Powder Abhishekam", "മഞ്ഞൾപ്പൊടി അഭിഷേകം", "₹50"], ["Lemon Garland", "നാരങ്ങമാല", null], ["Lemon Lamp", "നാരങ്ങ വിളക്ക്", null], ["Kedavilakku", "കെടാവിളക്ക്", "₹100"],
] as const;

type OfferingRow = readonly [string, string, string | null, string?, string?];
const toRows = (items: Offering[]): OfferingRow[] => items.map(item => [item.nameEn, item.nameMl, formatPrice(item.price), item.noteEn || undefined, item.noteMl || undefined]);
const initialOfferings = toRows(defaultOfferings);

function FestivalIcon({ kind }: { kind: "lamp" | "lotus" | "book" | "writing" | "ticket" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const shapes = {
    lamp: <><path {...common} d="M12 3.2c1.4 1.7 1.6 3.4 0 5.1-1.6-1.7-1.4-3.4 0-5.1Z"/><path {...common} d="M6.2 10.4h11.6l-1.5 4.3H7.7l-1.5-4.3Z"/><path {...common} d="M4.7 18h14.6M9.2 14.7 8 18m6.8-3.3 1.2 3.3"/></>,
    lotus: <><path {...common} d="M12 18.6c-4.4 0-7.2-2.3-8.6-5.8 2.9.1 5.1 1.1 6.6 3.3C8.8 12 9.4 8.1 12 5.4c2.6 2.7 3.2 6.6 2 10.7 1.5-2.2 3.7-3.2 6.6-3.3-1.4 3.5-4.2 5.8-8.6 5.8Z"/><path {...common} d="M12 18.6V9.8M8.6 18.1h6.8"/></>,
    book: <><path {...common} d="M4.6 5.7c2.7-.7 5 .1 7.4 1.8v11.1c-2.4-1.7-4.7-2.5-7.4-1.8V5.7Z"/><path {...common} d="M19.4 5.7c-2.7-.7-5 .1-7.4 1.8v11.1c2.4-1.7 4.7-2.5 7.4-1.8V5.7Z"/><path {...common} d="M7.2 9.1c1.3-.1 2.5.2 3.6.9m2-0.9c1.3-.1 2.5.2 3.6.9"/></>,
    writing: <><path {...common} d="m7.2 17.8 1.1-4.1L16.8 5a2 2 0 0 1 2.8 2.8l-8.7 8.5-3.7 1.5Z"/><path {...common} d="m15.3 6.5 2.8 2.8M4.5 20h15"/></>,
    ticket: <><path {...common} d="M5 6.3h14v3.1a2.2 2.2 0 0 0 0 4.4v3.9H5v-3.9a2.2 2.2 0 0 0 0-4.4V6.3Z"/><path {...common} d="M12 7.5v1.2m0 2.1V12m0 2.1v1.2"/></>,
  }[kind];
  return <i className="festival-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{shapes}</svg></i>;
}

export default function Home() {
  const [lang, setLang] = useState<"en" | "ml">("en");
  const [offerings, setOfferings] = useState<OfferingRow[]>(initialOfferings);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingOffering, setBookingOffering] = useState(initialOfferings[0][0]);
  const [devoteeName, setDevoteeName] = useState("");
  const inaugurationEndsAt = new Date("2026-08-23T23:59:59+05:30").getTime();
  const [showInauguration, setShowInauguration] = useState(() => Date.now() <= inaugurationEndsAt);
  useEffect(() => {
    document.documentElement.lang = lang;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: .08 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [lang, offerings]);
  useEffect(() => {
    const restoreLanguage = () => {
      const saved = window.localStorage.getItem("manakottukavu-language");
      if (saved === "en" || saved === "ml") setLang(saved);
    };
    restoreLanguage();
    window.addEventListener("storage", restoreLanguage);
    return () => window.removeEventListener("storage", restoreLanguage);
  }, []);
  useEffect(() => {
    fetch("/api/offerings")
      .then(response => response.ok ? response.json() : Promise.reject())
      .then((data: { offerings?: Offering[] }) => data.offerings?.length && setOfferings(toRows(data.offerings)))
      .catch(() => undefined);
  }, []);
  useEffect(() => {
    if (!showInauguration) return;
    const remaining = inaugurationEndsAt - Date.now();
    if (remaining <= 0) { setShowInauguration(false); return; }
    const timeout = window.setTimeout(() => setShowInauguration(false), Math.min(remaining + 1000, 2_147_000_000));
    return () => window.clearTimeout(timeout);
  }, [showInauguration, inaugurationEndsAt]);
  const toggleLanguage = () => setLang(current => {
    const next = current === "en" ? "ml" : "en";
    window.localStorage.setItem("manakottukavu-language", next);
    return next;
  });
  const L = ({ en, ml }: { en: React.ReactNode; ml: React.ReactNode }) => <>{lang === "en" ? en : ml}</>;
  const sendBooking = (event: React.FormEvent) => {
    event.preventDefault();
    const item = offerings.find(offering => offering[0] === bookingOffering) ?? offerings[0];
    const message = lang === "en"
      ? `Namaskaram, I would like to book ${item[0]} (${item[2] ?? "price on enquiry"})${devoteeName ? ` for ${devoteeName}` : ""}. Please share the available date and payment details.`
      : `നമസ്കാരം, ${item[1]} (${item[2] ?? "നിരക്ക് അന്വേഷിക്കുക"})${devoteeName ? ` — ${devoteeName} എന്ന പേരിൽ` : ""} ബുക്ക് ചെയ്യാൻ ആഗ്രഹിക്കുന്നു. ലഭ്യമായ തീയതിയും പണമടയ്ക്കാനുള്ള വിവരങ്ങളും അറിയിക്കുമോ?`;
    window.open(`https://wa.me/918129026387?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return <main className={`language-${lang}`}>
    <header className="site-header home-header">
      <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">ॐ</span><span><b>MANAKOTTUKAVU</b><small>മനക്കോട്ടുകാവ്</small></span></a>
      <nav aria-label="Primary navigation"><a href="#home"><L en="Home" ml="ഹോം"/></a><a href="#event"><L en="Upcoming Event" ml="വരാനിരിക്കുന്ന പരിപാടി"/></a><a href="#offerings"><L en="Offerings" ml="വഴിപാടുകൾ"/></a><a href="/committee"><L en="Manakottukavu Trust" ml="മനക്കോട്ടുകാവ് ട്രസ്റ്റ്"/></a><a href="#contact"><L en="Contact" ml="ബന്ധപ്പെടുക"/></a><a href="/renovation"><L en="Renovation" ml="പുനരുദ്ധാരണം"/></a></nav>
      <div className="header-actions"><button className="language-toggle" onClick={toggleLanguage} aria-label="Change language"><span className={lang === "en" ? "active" : ""}>EN</span><i/><span className={lang === "ml" ? "active" : ""}>മ</span></button><details className="mobile-menu"><summary aria-label={lang === "en" ? "Open menu" : "മെനു തുറക്കുക"}><span/><span/><span/></summary><nav aria-label="Mobile navigation"><a href="#home"><L en="Home" ml="ഹോം"/></a><a href="#event"><L en="Upcoming Event" ml="വരാനിരിക്കുന്ന പരിപാടി"/></a><a href="#offerings"><L en="Offerings" ml="വഴിപാടുകൾ"/></a><a href="/committee"><L en="Manakottukavu Trust" ml="മനക്കോട്ടുകാവ് ട്രസ്റ്റ്"/></a><a href="#contact"><L en="Contact" ml="ബന്ധപ്പെടുക"/></a><a href="/renovation"><L en="Renovation" ml="പുനരുദ്ധാരണം"/></a></nav></details></div>
    </header>

    <section className="hero minimal-hero" id="home">
      <div className="hero-visual"><img src="/temple-hero-nature.png" alt="Manakottukavu temple surrounded by Kerala greenery"/><div className="hero-shade"/></div>
      <div className="hero-copy reveal"><p className="eyebrow"><span/><L en="Paliam Devaswom" ml="പാലിയം ദേവസ്വം"/></p><h1><L en={<>Manakottukavu<br/>Temple</>} ml={<>മനക്കോട്ടുകാവ്<br/>ക്ഷേത്രം</>}/></h1><p className="hero-lead"><L en="A peaceful Bhagavathi shrine rooted in devotion, tradition, and community." ml="ഭക്തിയുടെയും പാരമ്പര്യത്തിന്റെയും കൂട്ടായ്മയുടെയും ശാന്തമായ ഭഗവതിസന്നിധി."/></p></div>
      <div className="hero-timings"><h2><L en="Temple Timing" ml="ക്ഷേത്ര സമയം"/></h2><dl><div><dt><L en="Morning" ml="രാവിലെ"/></dt><dd>05:30 AM - 09:00 AM</dd></div><div><dt><L en="Evening" ml="വൈകുന്നേരം"/></dt><dd>05:30 PM - 07:00 PM</dd></div></dl></div>
    </section>

    <button className="whatsapp-fab" onClick={() => setBookingOpen(true)} aria-label={lang === "en" ? "Book a pooja on WhatsApp" : "വാട്സ്ആപ്പിൽ പൂജ ബുക്ക് ചെയ്യുക"}><span className="wa-mark">WA</span><b><L en="Book Pooja" ml="പൂജ ബുക്ക് ചെയ്യുക"/></b></button>
    {bookingOpen && <div className="booking-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && setBookingOpen(false)}><section className="booking-dialog" role="dialog" aria-modal="true" aria-labelledby="booking-title"><button className="booking-close" onClick={() => setBookingOpen(false)} aria-label="Close">×</button><p className="section-kicker"><L en="WhatsApp booking" ml="വാട്സ്ആപ്പ് ബുക്കിംഗ്"/></p><h2 id="booking-title"><L en="Book your pooja" ml="പൂജ ബുക്ക് ചെയ്യുക"/></h2><p><L en="Choose an offering and send the prepared request directly to the temple’s WhatsApp." ml="ഒരു വഴിപാട് തിരഞ്ഞെടുത്ത് തയ്യാറാക്കിയ അഭ്യർത്ഥന ക്ഷേത്രത്തിന്റെ വാട്സ്ആപ്പിലേക്ക് നേരിട്ട് അയയ്ക്കുക."/></p><form onSubmit={sendBooking}><label><span><L en="Offering" ml="വഴിപാട്"/></span><select value={bookingOffering} onChange={event => setBookingOffering(event.target.value)}>{offerings.map(offering => <option value={offering[0]} key={offering[0]}>{lang === "en" ? offering[0] : offering[1]} · {offering[2] ?? (lang === "en" ? "Enquire" : "അന്വേഷിക്കുക")}</option>)}</select></label><label><span><L en="Devotee name & star (optional)" ml="ഭക്തന്റെ പേരും നക്ഷത്രവും (ഐച്ഛികം)"/></span><input value={devoteeName} onChange={event => setDevoteeName(event.target.value)} placeholder={lang === "en" ? "Name and birth star for the offering" : "വഴിപാടിനുള്ള പേരും നക്ഷത്രവും"}/></label><button className="booking-submit" type="submit"><span className="wa-mark small">WA</span><L en="Continue on WhatsApp" ml="വാട്സ്ആപ്പിൽ തുടരുക"/></button></form><small><L en="WhatsApp: +91 81290 26387" ml="വാട്സ്ആപ്പ്: +91 81290 26387"/></small></section></div>}

    <section className="navarathri-event reveal" id="event"><div className="festival-copy"><p className="festival-status"><span/><L en="Now celebrating" ml="നടന്നുകൊണ്ടിരിക്കുന്നു"/></p><p className="section-kicker"><L en="October 11–21, 2026" ml="2026 ഒക്ടോബർ 11 മുതൽ 21 വരെ"/></p><h2><L en="Navarathri Mahotsavam" ml="നവരാത്രി മഹോത്സവം"/></h2><p><L en="Nine sacred days of devotion at Manakottukavu Temple. All devotees are warmly welcome." ml="മനക്കോട്ടുകാവ് ക്ഷേത്രത്തിലെ ഒൻപത് ദിവസത്തെ ഭക്തിനിർഭരമായ നവരാത്രി മഹോത്സവത്തിലേക്ക് ഏവരെയും സ്നേഹപൂർവം സ്വാഗതം ചെയ്യുന്നു."/></p><div className="festival-programme"><div><i className="festival-icon" aria-hidden="true">🪔</i><span><L en="18 October · 5:00 PM" ml="ഒക്ടോബർ 18 · വൈകിട്ട് 5 മണി"/></span><b><L en="Pooja Veyppu" ml="പൂജവെപ്പ്"/></b></div><div><i className="festival-icon" aria-hidden="true">🪷</i><span><L en="19 October" ml="ഒക്ടോബർ 19"/></span><b><L en="Durgashtami" ml="ദുർഗാഷ്ടമി"/></b></div><div><i className="festival-icon" aria-hidden="true">🪷</i><span><L en="20 October" ml="ഒക്ടോബർ 20"/></span><b><L en="Mahanavami" ml="മഹാനവമി"/></b></div><div><i className="festival-icon" aria-hidden="true">📖</i><span><L en="21 October" ml="ഒക്ടോബർ 21"/></span><b><L en="Vijayadashami" ml="വിജയദശമി"/></b><small><L en="Books available from 8:00 AM" ml="പുസ്തകം ലഭിക്കുന്നത് രാവിലെ 8 മണി മുതൽ"/></small></div><div><i className="festival-icon" aria-hidden="true">✍️</i><span><L en="21 October · from 8:30 AM" ml="ഒക്ടോബർ 21 · രാവിലെ 8:30 മുതൽ"/></span><b><L en="Vidyarambham" ml="വിദ്യാരംഭം"/></b><small><L en="Writing initiation begins at 8:30 AM" ml="എഴുത്തിനിരുത്തുന്നത് രാവിലെ 8:30 മുതൽ"/></small></div></div></div><figure className="festival-poster"><img src="/events/navarathri-mahotsavam-2026.jpeg" alt="Navarathri Mahotsavam programme poster"/><figcaption><L en="Manakottukavu Temple · Navarathri Mahotsavam" ml="മനക്കോട്ടുകാവ് ക്ഷേത്രം · നവരാത്രി മഹോത്സവം"/></figcaption></figure></section>

    <section className="upcoming-event reveal" id="upcoming"><div className="event-intro"><p className="section-kicker"><L en="Coming up" ml="വരാനിരിക്കുന്ന പരിപാടി"/></p><h2><L en="Vishu Gift Draw" ml="വിഷു സമ്മാന നറുക്കെടുപ്പ്"/></h2><p><L en="Support the Manakottukavu renovation and join a festive draw filled with wonderful gifts." ml="മനക്കോട്ടുകാവ് പുനരുദ്ധാരണ പ്രവർത്തനങ്ങളെ സഹായിക്കൂ; ആകർഷകമായ സമ്മാനങ്ങളോടെയുള്ള വിഷു നറുക്കെടുപ്പിൽ പങ്കാളിയാകൂ."/></p></div><div className="event-details"><div className="event-price"><i aria-hidden="true">🎟️</i><small><L en="Gift Coupon" ml="സമ്മാന കൂപ്പൺ"/></small><strong>₹200</strong></div><dl><div><dt><L en="Draw" ml="നറുക്കെടുപ്പ്"/></dt><dd><L en="15 April 2027 · 3:00 PM" ml="2027 ഏപ്രിൽ 15 · വൈകിട്ട് 3 മണി"/></dd></div><div><dt><L en="Venue" ml="വേദി"/></dt><dd><L en="Manakottukavu Sannidhi" ml="മനക്കോട്ടുകാവ് സന്നിധി"/></dd></div></dl><a className="event-link" href="/gift-coupon"><L en="Explore the event" ml="പരിപാടിയുടെ വിശദാംശങ്ങൾ"/><span>→</span></a></div></section>

    <section className="offerings-section minimal-offerings" id="offerings">
      <div className="section-heading reveal"><div><p className="section-kicker light"><L en="Vazhipadu" ml="വഴിപാടുകൾ"/></p><h2><L en="Temple offerings" ml="ക്ഷേത്ര വഴിപാടുകൾ"/></h2></div></div>
      <div className="offering-grid">{offerings.map((o, i) => <article className="offering-card reveal" key={o[0]}><div className="offering-top"><span>{String(i+1).padStart(2,"0")}</span><b>{o[1]}</b></div><h3>{lang === "en" ? o[0] : o[1]}</h3>{o[3] && <p>{lang === "en" ? o[3] : o[4]}</p>}<div className="offering-bottom"><strong>{o[2] ?? <L en="Enquire" ml="അന്വേഷിക്കുക"/>}</strong><button className="offering-book-button" type="button" onClick={() => { setBookingOffering(o[0]); setBookingOpen(true); }}><L en="Book" ml="ബുക്ക് ചെയ്യുക"/></button></div></article>)}</div>
    </section>

    <section className="contact-section" id="contact"><div><p className="section-kicker"><L en="Contact" ml="ബന്ധപ്പെടുക"/></p><h2><L en="Manakottukavu, Mullurkkara" ml="മനക്കോട്ടുകാവ്, മുള്ളൂർക്കര"/></h2><a className="primary-contact" href="tel:+918129026387">+91 81290 26387</a></div><div className="contact-card"><span><L en="Manakottukavu Trust" ml="മനക്കോട്ടുകാവ് ട്രസ്റ്റ്"/></span><a href="tel:+919745822535"><b><L en="Ajesh Kumar" ml="അജേഷ് കുമാർ"/></b><small><L en="President" ml="പ്രസിഡന്റ്"/> · 97458 22535</small></a><a href="tel:+918848403303"><b><L en="K. Ravi" ml="കെ. രവി"/></b><small><L en="Secretary" ml="സെക്രട്ടറി"/> · 88484 03303</small></a><a href="tel:+919441270765"><b><L en="K. E. Ashok Kumar" ml="കെ. ഇ. അശോക് കുമാർ"/></b><small><L en="Treasurer" ml="ട്രഷറർ"/> · 94412 70765</small></a></div></section>

    <footer><a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">ॐ</span><span><b>MANAKOTTUKAVU</b><small>മനക്കോട്ടുകാവ്</small></span></a><div><a href="#offerings"><L en="Offerings" ml="വഴിപാടുകൾ"/></a><a href="/committee"><L en="Manakottukavu Trust" ml="മനക്കോട്ടുകാവ് ട്രസ്റ്റ്"/></a><a href="/renovation"><L en="Renovation" ml="പുനരുദ്ധാരണം"/></a><a href={facebookUrl} target="_blank" rel="noreferrer">Facebook</a><a className="admin-login-link" href="/temple-login"><L en="Admin Login" ml="അഡ്മിൻ ലോഗിൻ"/></a></div><small className="footer-bottom"><span>© {new Date().getFullYear()} Manakottukavu Trust</span><span>Reg. No. 28/IV/2025</span><span>Site managed by Nipun Mohan</span></small></footer>
  </main>;
}
