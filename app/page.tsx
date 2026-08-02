"use client";

import { useEffect, useState } from "react";

const facebookUrl = "https://www.facebook.com/people/%E0%B4%AE%E0%B4%A8%E0%B4%95%E0%B5%8D%E0%B4%95%E0%B5%8B%E0%B4%9F%E0%B5%8D%E0%B4%9F%E0%B5%81%E0%B4%95%E0%B4%BE%E0%B4%B5%E0%B5%8D-%E0%B4%AE%E0%B5%81%E0%B4%B3%E0%B5%8D%E0%B4%B3%E0%B5%82%E0%B5%BC%E0%B4%95%E0%B5%8D%E0%B4%95%E0%B4%B0/100089469818723/";

const offerings = [
  { en: "Pushpanjali", ml: "പുഷ്പാഞ്ജലി", price: "₹50", enNote: "A floral prayer offered in your name", mlNote: "നിങ്ങളുടെ പേരിലും നക്ഷത്രത്തിലും നടത്തുന്ന പുഷ്പാർച്ചന" },
  { en: "Neyvilakku", ml: "നെയ്യ് വിളക്ക്", price: "₹100", enNote: "A ghee lamp lit at the sacred shrine", mlNote: "ദേവസന്നിധിയിൽ തെളിയിക്കുന്ന നെയ്യ് വിളക്ക്" },
  { en: "Ganapathy Homam", ml: "ഗണപതി ഹോമം", price: "₹500", enNote: "Prayer for auspicious beginnings", mlNote: "ശുഭാരംഭത്തിനും വിഘ്നനിവാരണത്തിനുമുള്ള ഹോമം" },
  { en: "Bhagavathi Seva", ml: "ഭഗവതി സേവ", price: "₹750", enNote: "A devotional offering to the Divine Mother", mlNote: "ദേവീചൈതന്യത്തിനായി ഭക്തിപൂർവ്വം നടത്തുന്ന സേവ" },
  { en: "Kalabhairava Pooja", ml: "കാലഭൈരവ പൂജ", price: "₹1,001", enNote: "Special worship with traditional rites", mlNote: "പരമ്പരാഗത വിധിപ്രകാരമുള്ള വിശേഷാൽ പൂജ" },
  { en: "Guruthi Pooja", ml: "ഗുരുതി പൂജ", price: "₹1,500", enNote: "A powerful traditional Kerala ritual", mlNote: "കേരളീയ ആചാരപ്രകാരമുള്ള ശക്തമായ അനുഷ്ഠാനം" },
];

const photos = [
  { src: "/gallery/temple-view.jpg", en: "The temple amid Mullurkkara’s greenery", ml: "മുള്ളൂർക്കരയുടെ പച്ചപ്പിനിടയിലെ ക്ഷേത്രം" },
  { src: "/gallery/sacred-tree.webp", en: "The sacred grove and Kalabhairava shrine", ml: "കാവും കാലഭൈരവ സന്നിധിയും" },
  { src: "/gallery/pushpanjali.webp", en: "A floral offering at the shrine", ml: "ദേവസന്നിധിയിലെ പുഷ്പാർച്ചന" },
  { src: "/gallery/ritual.jpg", en: "Traditional temple rites", ml: "പരമ്പരാഗത ക്ഷേത്രചടങ്ങുകൾ" },
  { src: "/gallery/renewal-model.jpg", en: "Architectural vision for the renewal", ml: "നവീകരണത്തിന്റെ വാസ്തുശിൽപ്പ മാതൃക" },
  { src: "/gallery/renewal-model-aerial.jpg", en: "The proposed renewed temple complex", ml: "നവീകരിച്ച ക്ഷേത്രസമുച്ചയത്തിന്റെ മാതൃക" },
  { src: "/gallery/renovation-work.jpg", en: "Devotees taking part in the work", ml: "നവീകരണത്തിൽ പങ്കാളികളാകുന്ന ഭക്തർ" },
  { src: "/gallery/stonework.jpg", en: "Traditional stone craftsmanship", ml: "പരമ്പരാഗത ശില്പവൈഭവം" },
  { src: "/gallery/green-shrine.webp", en: "A shrine embraced by nature", ml: "പ്രകൃതിയുടെ മടിത്തട്ടിലെ സന്നിധി" },
];

export default function Home() {
  const [lang, setLang] = useState<"en" | "ml">("en");

  useEffect(() => {
    document.documentElement.lang = lang === "ml" ? "ml" : "en";
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [lang]);

  const L = ({ en, ml }: { en: React.ReactNode; ml: React.ReactNode }) => <>{lang === "en" ? en : ml}</>;

  return (
    <main className={`language-${lang}`}>
      <div className="announcement">
        <span>തിരുനട നവീകരണം</span>
        <p><L en="The sacred renewal is underway — every contribution brings the sanctum closer to completion." ml="തിരുനട നവീകരണം പുരോഗമിക്കുന്നു — ഓരോ സംഭാവനയും പുണ്യസങ്കൽപ്പത്തിന്റെ പൂർത്തീകരണത്തിലേക്കുള്ള ചുവടാണ്." /></p>
        <a href="#donate"><L en="Support renovation" ml="നവീകരണത്തെ പിന്തുണയ്ക്കുക" /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Manakottukavu home">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span><b>MANAKOTTUKAVU</b><small>മനക്കോട്ടുകാവ് · മുള്ളൂർക്കര</small></span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#about"><L en="The Temple" ml="ക്ഷേത്രം" /></a>
          <a href="#offerings"><L en="Offerings" ml="വഴിപാടുകൾ" /></a>
          <a href="#gallery"><L en="Gallery" ml="ചിത്രശാല" /></a>
          <a href="#renovation"><L en="Renovation" ml="നവീകരണം" /></a>
          <a href="#visit"><L en="Visit" ml="സന്ദർശനം" /></a>
        </nav>
        <div className="header-tools">
          <button className="language-toggle" onClick={() => setLang(lang === "en" ? "ml" : "en")} aria-label={lang === "en" ? "Switch to Malayalam" : "Switch to English"}>
            <span className={lang === "en" ? "active" : ""}>EN</span><i />
            <span className={lang === "ml" ? "active" : ""}>മ</span>
          </button>
          <a className="header-cta" href="#donate"><L en="Donate now" ml="സംഭാവന" /> <span>↗</span></a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span /> <L en="A living sacred tradition in Kerala" ml="കേരളത്തിന്റെ ജീവിക്കുന്ന ദേവപാരമ്പര്യം" /></p>
          <h1><L en={<>Renewing a sacred home, <em>together.</em></>} ml={<>പുണ്യസന്നിധിയുടെ <em>പുനരുജ്ജീവനം.</em></>} /></h1>
          <p className="hero-lead"><L en="Manakottukavu is a peaceful Hindu temple in Mullurkkara. Today, its devotees are coming together to restore this cherished place of worship for generations to come." ml="മുള്ളൂർക്കരയിലെ ശാന്തസുന്ദരമായ ഹിന്ദു ക്ഷേത്രമാണ് മനക്കോട്ടുകാവ്. വരുംതലമുറകൾക്കായി ഈ പുണ്യസ്ഥാനം പുനരുദ്ധരിക്കാൻ ഭക്തജനങ്ങൾ ഇന്ന് ഒരുമിച്ചുനിൽക്കുന്നു." /></p>
          <div className="hero-actions">
            <a className="button button-gold" href="#donate"><L en="Contribute to the renewal" ml="നവീകരണത്തിൽ പങ്കാളിയാകുക" /> <span>→</span></a>
            <a className="text-link" href="#offerings"><L en="Explore offerings" ml="വഴിപാടുകൾ കാണുക" /> <span>↓</span></a>
          </div>
          <div className="hero-meta" aria-label="Temple information">
            <div><b><L en="Sacred renewal" ml="തിരുനട നവീകരണം" /></b><span><L en="Now underway" ml="പുരോഗമിക്കുന്നു" /></span></div>
            <div><b><L en="Mullurkkara" ml="മുള്ളൂർക്കര" /></b><span><L en="Thrissur, Kerala" ml="തൃശ്ശൂർ, കേരളം" /></span></div>
            <div><b><L en="Open to all" ml="എല്ലാവർക്കും സ്വാഗതം" /></b><span><L en="A quiet place of prayer" ml="ശാന്തമായ പ്രാർത്ഥനാസ്ഥലം" /></span></div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Kerala temple at dusk">
          <div className="ember ember-one" /><div className="ember ember-two" /><div className="ember ember-three" />
          <div className="sun" /><div className="roof roof-back" /><div className="roof roof-front" />
          <div className="temple-door"><span>ॐ</span></div><div className="lamp"><i /><b /><em /></div>
          <p>ദേവസന്നിധിയിലേക്കൊരു സമർപ്പണം</p>
        </div>
      </section>

      <section className="intro reveal" id="about">
        <div className="section-kicker">01 · <L en="The temple" ml="ക്ഷേത്രം" /></div>
        <div className="intro-main"><p className="malayalam-display">മനക്കോട്ടുകാവ്</p><h2><L en={<>A quiet sanctuary,<br />rooted in <em>devotion.</em></>} ml={<>ഭക്തിയിൽ വേരൂന്നിയ<br /><em>ശാന്തസങ്കേതം.</em></>} /></h2></div>
        <div className="intro-copy">
          <p><L en="Set within the green landscape of Mullurkkara, Manakottukavu carries a gentle, intimate spirit—free from rush, close to the community, and alive with Kerala’s temple traditions." ml="മുള്ളൂർക്കരയുടെ പച്ചപ്പിൽ സ്ഥിതിചെയ്യുന്ന മനക്കോട്ടുകാവ്, തിരക്കുകളിൽനിന്നകന്ന് സമൂഹത്തോട് ചേർന്നുനിൽക്കുന്ന, കേരളീയ ക്ഷേത്രപാരമ്പര്യം നിറഞ്ഞ ശാന്തസന്നിധിയാണ്." /></p>
          <p><L en="The temple’s worship includes the sacred presence of Bhairavi and Kalabhairava. Its renewal protects more than a structure; it carries forward a living relationship between place, prayer, and people." ml="ഭൈരവിയുടെയും കാലഭൈരവന്റെയും ദേവസങ്കൽപ്പങ്ങളാണ് ക്ഷേത്രാരാധനയുടെ കേന്ദ്രം. ഈ നവീകരണം ഒരു കെട്ടിടത്തിന്റെ സംരക്ഷണം മാത്രമല്ല; ദേശവും പ്രാർത്ഥനയും ജനങ്ങളും തമ്മിലുള്ള പുണ്യബന്ധത്തിന്റെ തുടർച്ചയാണ്." /></p>
          <a href="#visit"><L en="Plan a visit" ml="സന്ദർശനം ആസൂത്രണം ചെയ്യുക" /> <span>→</span></a>
        </div>
      </section>

      <section className="offerings-section" id="offerings">
        <div className="section-heading reveal">
          <div><p className="section-kicker light">02 · <L en="Vazhipadu" ml="വഴിപാടുകൾ" /></p><h2><L en={<>Offerings made<br />with <em>intention.</em></>} ml={<>ഭക്തിപൂർവ്വമായ<br /><em>സമർപ്പണങ്ങൾ.</em></>} /></h2></div>
          <p><L en="Choose a traditional offering for prayer, gratitude, wellbeing, or an auspicious beginning. More offerings can be added after confirmation by the temple committee." ml="പ്രാർത്ഥനയ്ക്കും നന്ദിക്കും ഐശ്വര്യത്തിനും ശുഭാരംഭത്തിനുമായി പരമ്പരാഗത വഴിപാട് തിരഞ്ഞെടുക്കാം. ക്ഷേത്രസമിതിയുടെ സ്ഥിരീകരണത്തിനു ശേഷം കൂടുതൽ വഴിപാടുകൾ ചേർക്കുന്നതാണ്." /></p>
        </div>
        <div className="offering-grid">
          {offerings.map((offering, index) => <article className="offering-card reveal" key={offering.en} style={{ transitionDelay: `${index * 55}ms` }}>
            <div className="offering-top"><span>{String(index + 1).padStart(2, "0")}</span><b>{offering.ml}</b></div>
            <h3>{lang === "en" ? offering.en : offering.ml}</h3><p>{lang === "en" ? offering.enNote : offering.mlNote}</p>
            <div className="offering-bottom"><strong>{offering.price}</strong><a href="#contact"><L en="Enquire" ml="അന്വേഷിക്കുക" /> <span>↗</span></a></div>
          </article>)}
        </div>
        <p className="offering-note"><L en="Indicative starter list · Please confirm names and prices with the temple committee before accepting bookings." ml="പ്രാരംഭ പട്ടിക · ബുക്കിംഗ് സ്വീകരിക്കുന്നതിന് മുമ്പ് പേരുകളും നിരക്കുകളും ക്ഷേത്രസമിതിയുമായി സ്ഥിരീകരിക്കുക." /></p>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="gallery-heading reveal">
          <div><p className="section-kicker">03 · <L en="Gallery" ml="ചിത്രശാല" /></p><h2><L en={<>Moments from the<br /><em>sacred grove.</em></>} ml={<>കാവിലെ<br /><em>പുണ്യനിമിഷങ്ങൾ.</em></>} /></h2></div>
          <div><p><L en="Temple life, worship, and the renewal journey—collected from the temple’s Google listing and official Facebook page." ml="ക്ഷേത്രജീവിതം, ആരാധന, നവീകരണയാത്ര—ക്ഷേത്രത്തിന്റെ ഗൂഗിൾ ലിസ്റ്റിംഗിലും ഔദ്യോഗിക ഫേസ്ബുക്ക് പേജിലും നിന്നുള്ള ചിത്രങ്ങൾ." /></p><a href={facebookUrl} target="_blank" rel="noreferrer"><L en="Follow on Facebook" ml="ഫേസ്ബുക്കിൽ പിന്തുടരുക" /> <span>↗</span></a></div>
        </div>
        <div className="photo-grid">
          {photos.map((photo, index) => <figure className={`photo-card photo-${index + 1} reveal`} key={photo.src} style={{ transitionDelay: `${(index % 3) * 70}ms` }}><img src={photo.src} alt={lang === "en" ? photo.en : photo.ml} loading="lazy" /><figcaption><span>{String(index + 1).padStart(2, "0")}</span>{lang === "en" ? photo.en : photo.ml}</figcaption></figure>)}
        </div>
        <div className="video-gallery reveal">
          <div className="video-intro"><p className="section-kicker"><L en="Temple videos" ml="ക്ഷേത്ര ദൃശ്യങ്ങൾ" /></p><h3><L en="Watch the tradition come alive." ml="ആചാരപാരമ്പര്യം നേരിൽ കാണാം." /></h3></div>
          <article className="video-card video-facebook"><iframe title="Manakottukavu Facebook reel" src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1509940543736983%2F&show_text=false&width=267&t=0" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen loading="lazy" /><div><span>Facebook Reel</span><b><L en="From the official Manakottukavu page" ml="മനക്കോട്ടുകാവിന്റെ ഔദ്യോഗിക പേജിൽ നിന്ന്" /></b></div></article>
          <article className="video-card"><iframe title="Manakottukavu Bhairavi Sankalpam" src="https://www.youtube-nocookie.com/embed/7vX5mXppfXo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy" /><div><span>YouTube</span><b><L en="Manakottukavu Bhairavi Sankalpam" ml="മനക്കോട്ടുകാവ് ഭൈരവി സങ്കൽപ്പം" /></b></div></article>
          <article className="video-card"><iframe title="Manakottukavu Ashtamangala Prasnam" src="https://www.youtube-nocookie.com/embed/5Hy0EXG2Dyw" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy" /><div><span>YouTube</span><b><L en="Ashtamangala Prasnam at Manakottukavu" ml="മനക്കോട്ടുകാവിലെ അഷ്ടമംഗല പ്രശ്നം" /></b></div></article>
        </div>
      </section>

      <section className="renovation" id="renovation">
        <div className="renovation-art reveal" aria-hidden="true"><span>॥</span><div /></div>
        <div className="renovation-copy reveal"><p className="section-kicker">04 · <L en="Sacred renovation" ml="തിരുനട നവീകരണം" /></p><h2><L en={<>Help restore what<br />time has <em>carried.</em></>} ml={<>കാലം കാത്ത<br /><em>പൈതൃകം സംരക്ഷിക്കാം.</em></>} /></h2>
          <p><L en="The renovation will preserve the temple’s Kerala character while strengthening its sacred spaces for everyday worship and future generations. Contributions of every size are part of this collective offering." ml="ക്ഷേത്രത്തിന്റെ കേരളീയ തനിമ നിലനിർത്തിക്കൊണ്ട് നിത്യാരാധനയ്ക്കും വരുംതലമുറകൾക്കുമായി പുണ്യസ്ഥലങ്ങൾ ശക്തിപ്പെടുത്തുന്നതാണ് നവീകരണം. ഓരോ സംഭാവനയും ഈ കൂട്ടായ സമർപ്പണത്തിന്റെ ഭാഗമാണ്." /></p>
          <ul><li><span>01</span><L en="Sanctum and structural renewal" ml="ശ്രീകോവിലും ഘടനയും നവീകരിക്കൽ" /></li><li><span>02</span><L en="Traditional roof and woodwork" ml="പരമ്പരാഗത മേൽക്കൂരയും മരപ്പണിയും" /></li><li><span>03</span><L en="Courtyard and devotee facilities" ml="ചുറ്റമ്പലവും ഭക്തജന സൗകര്യങ്ങളും" /></li></ul>
        </div>
      </section>

      <section className="donate reveal" id="donate"><p className="donate-symbol" aria-hidden="true">✦</p><p className="section-kicker centered"><L en="A shared act of devotion" ml="ഒരു കൂട്ടായ ഭക്തിസമർപ്പണം" /></p><h2><L en={<>Every offering becomes<br />part of the <em>renewal.</em></>} ml={<>ഓരോ സമർപ്പണവും<br /><em>നവീകരണത്തിന്റെ ഭാഗം.</em></>} /></h2>
        <p><L en="Online payment details are being prepared. Until the temple committee verifies the official bank and UPI information, please use the enquiry option below to register your interest." ml="ഓൺലൈൻ പണമടയ്ക്കാനുള്ള വിവരങ്ങൾ തയ്യാറാക്കിവരുന്നു. ഔദ്യോഗിക ബാങ്ക്, UPI വിവരങ്ങൾ ക്ഷേത്രസമിതി സ്ഥിരീകരിക്കുന്നതുവരെ താഴെയുള്ള അന്വേഷണ സംവിധാനം ഉപയോഗിച്ച് താൽപര്യം അറിയിക്കുക." /></p>
        <div className="donation-amounts" aria-label="Suggested donation amounts"><span>₹501</span><span>₹1,001</span><span>₹5,001</span><span>₹10,001</span></div>
        <a className="button button-dark" href="#contact"><L en="Request donation details" ml="സംഭാവനാ വിവരങ്ങൾ അറിയുക" /> <span>→</span></a><small><L en="Official payment information will be published after committee verification." ml="സമിതി സ്ഥിരീകരിച്ചശേഷം ഔദ്യോഗിക പണമടയ്ക്കൽ വിവരങ്ങൾ പ്രസിദ്ധീകരിക്കും." /></small>
      </section>

      <section className="visit" id="visit"><div className="reveal"><p className="section-kicker light">05 · <L en="Visit Manakottukavu" ml="മനക്കോട്ടുകാവ് സന്ദർശിക്കുക" /></p><h2><L en="Come with a quiet heart." ml="ശാന്തമായ മനസ്സോടെ വരിക." /></h2><p>P74C+QGQ, <L en="Mullurkkara" ml="മുള്ളൂർക്കര" /><br /><L en="Thrissur, Kerala 680583, India" ml="തൃശ്ശൂർ, കേരളം 680583, ഇന്ത്യ" /></p><a href="https://www.google.com/maps/search/?api=1&query=Manakottukavu+Mullurkkara" target="_blank" rel="noreferrer"><L en="Open in Google Maps" ml="ഗൂഗിൾ മാപ്പിൽ തുറക്കുക" /> <span>↗</span></a></div>
        <div className="visit-card reveal"><span><L en="KERALA" ml="കേരളം" /></span><b><L en={<>MANAKOTTUKAVU<br />MULLURKKARA</>} ml={<>മനക്കോട്ടുകാവ്<br />മുള്ളൂർക്കര</>} /></b><i>തൃശ്ശൂർ ജില്ല</i></div>
      </section>

      <footer id="contact"><a className="brand footer-brand" href="#home"><span className="brand-mark">✦</span><span><b>MANAKOTTUKAVU</b><small>മനക്കോട്ടുകാവ് · മുള്ളൂർക്കര</small></span></a><p><L en="Temple committee contact, verified donation details, and offering booking information can be added here before launch." ml="ക്ഷേത്രസമിതി ബന്ധപ്പെടാനുള്ള നമ്പർ, സ്ഥിരീകരിച്ച സംഭാവനാ വിവരങ്ങൾ, വഴിപാട് ബുക്കിംഗ് വിവരങ്ങൾ എന്നിവ പ്രസിദ്ധീകരണത്തിന് മുമ്പ് ഇവിടെ ചേർക്കാം." /></p><div><a href="#offerings"><L en="Offerings" ml="വഴിപാടുകൾ" /></a><a href="#gallery"><L en="Gallery" ml="ചിത്രശാല" /></a><a href={facebookUrl} target="_blank" rel="noreferrer">Facebook</a><a href="#visit"><L en="Visit" ml="സന്ദർശനം" /></a></div><small>© {new Date().getFullYear()} Manakottukavu · <L en="With devotion, from Mullurkkara." ml="മുള്ളൂർക്കരയിൽ നിന്ന്, ഭക്തിപൂർവ്വം." /></small></footer>
    </main>
  );
}
