import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manakottukavu | Sacred Renewal",
  description:
    "Support the sacred renovation of Manakottukavu, Mullurkara, and discover temple offerings.",
};

const offerings = [
  { name: "Pushpanjali", malayalam: "പുഷ്പാഞ്ജലി", price: "₹50", note: "A floral prayer offered in your name" },
  { name: "Neyvilakku", malayalam: "നെയ്യ് വിളക്ക്", price: "₹100", note: "A ghee lamp lit at the sacred shrine" },
  { name: "Ganapathy Homam", malayalam: "ഗണപതി ഹോമം", price: "₹500", note: "Prayer for auspicious beginnings" },
  { name: "Bhagavathi Seva", malayalam: "ഭഗവതി സേവ", price: "₹750", note: "A devotional offering to the Divine Mother" },
  { name: "Kalabhairava Pooja", malayalam: "കാലഭൈരവ പൂജ", price: "₹1,001", note: "Special worship with traditional rites" },
  { name: "Guruthi Pooja", malayalam: "ഗുരുതി പൂജ", price: "₹1,500", note: "A powerful traditional Kerala ritual" },
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <span>തിരുനട നവീകരണം</span>
        <p>The sacred renewal is underway — every contribution brings the sanctum closer to completion.</p>
        <a href="#donate">Support renovation</a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Manakottukavu home">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span><b>MANAKOTTUKAVU</b><small>മനക്കോട്ടുകാവ് · Mullurkara</small></span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#about">The Temple</a>
          <a href="#offerings">Offerings</a>
          <a href="#renovation">Renovation</a>
          <a href="#visit">Visit</a>
        </nav>
        <a className="header-cta" href="#donate">Donate now <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A living sacred tradition in Kerala</p>
          <h1>Renewing a sacred home, <em>together.</em></h1>
          <p className="hero-lead">Manakottukavu is a peaceful Hindu temple in Mullurkara. Today, its devotees are coming together to restore this cherished place of worship for generations to come.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#donate">Contribute to the renewal <span>→</span></a>
            <a className="text-link" href="#offerings">Explore offerings <span>↓</span></a>
          </div>
          <div className="hero-meta" aria-label="Temple information">
            <div><b>4.8</b><span>Google rating</span></div>
            <div><b>680583</b><span>Mullurkara, Kerala</span></div>
            <div><b>Open to all</b><span>A quiet place of prayer</span></div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Kerala temple at dusk">
          <div className="sun" />
          <div className="roof roof-back" />
          <div className="roof roof-front" />
          <div className="temple-door"><span>ॐ</span></div>
          <div className="lamp"><i /><b /><em /></div>
          <p>ദേവസന്നിധിയിലേക്കൊരു സമർപ്പണം</p>
        </div>
      </section>

      <section className="intro" id="about">
        <div className="section-kicker">01 · The temple</div>
        <div className="intro-main">
          <p className="malayalam-display">മനക്കോട്ടുകാവ്</p>
          <h2>A quiet sanctuary,<br />rooted in <em>devotion.</em></h2>
        </div>
        <div className="intro-copy">
          <p>Set within the green landscape of Mullurkara, Manakottukavu carries a gentle, intimate spirit—free from rush, close to the community, and alive with Kerala’s temple traditions.</p>
          <p>The temple’s worship includes the sacred presence of Bhairavi and Kalabhairava. Its renewal protects more than a structure; it carries forward a living relationship between place, prayer, and people.</p>
          <a href="#visit">Plan a visit <span>→</span></a>
        </div>
      </section>

      <section className="offerings-section" id="offerings">
        <div className="section-heading">
          <div><p className="section-kicker light">02 · Vazhipadu</p><h2>Offerings made<br />with <em>intention.</em></h2></div>
          <p>Choose a traditional offering for prayer, gratitude, wellbeing, or an auspicious beginning. This starter list can be expanded as the temple committee confirms more offerings.</p>
        </div>
        <div className="offering-grid">
          {offerings.map((offering, index) => (
            <article className="offering-card" key={offering.name}>
              <div className="offering-top"><span>{String(index + 1).padStart(2, "0")}</span><b>{offering.malayalam}</b></div>
              <h3>{offering.name}</h3>
              <p>{offering.note}</p>
              <div className="offering-bottom"><strong>{offering.price}</strong><a href="#contact" aria-label={`Enquire about ${offering.name}`}>Enquire <span>↗</span></a></div>
            </article>
          ))}
        </div>
        <p className="offering-note">Indicative starter list · Please confirm names and prices with the temple committee before accepting bookings.</p>
      </section>

      <section className="renovation" id="renovation">
        <div className="renovation-art" aria-hidden="true"><span>॥</span><div /></div>
        <div className="renovation-copy">
          <p className="section-kicker">03 · Sacred renovation</p>
          <h2>Help restore what<br />time has <em>carried.</em></h2>
          <p>The renovation will preserve the temple’s Kerala character while strengthening its sacred spaces for everyday worship and future generations. Contributions of every size are part of this collective offering.</p>
          <ul>
            <li><span>01</span> Sanctum and structural renewal</li>
            <li><span>02</span> Traditional roof and woodwork</li>
            <li><span>03</span> Courtyard and devotee facilities</li>
          </ul>
        </div>
      </section>

      <section className="donate" id="donate">
        <p className="donate-symbol" aria-hidden="true">✦</p>
        <p className="section-kicker centered">A shared act of devotion</p>
        <h2>Every offering becomes<br />part of the <em>renewal.</em></h2>
        <p>Online payment details are being prepared. Until the temple committee verifies the official bank and UPI information, please use the enquiry option below to register your interest.</p>
        <div className="donation-amounts" aria-label="Suggested donation amounts">
          <span>₹501</span><span>₹1,001</span><span>₹5,001</span><span>₹10,001</span>
        </div>
        <a className="button button-dark" href="#contact">Request donation details <span>→</span></a>
        <small>Official payment information will be published after committee verification.</small>
      </section>

      <section className="visit" id="visit">
        <div>
          <p className="section-kicker light">04 · Visit Manakottukavu</p>
          <h2>Come with a quiet heart.</h2>
          <p>P74C+QGQ, Mullurkara<br />Kerala 680583, India</p>
          <a href="https://www.google.com/maps/search/?api=1&query=Manakottukavu+Mullurkara" target="_blank" rel="noreferrer">Open in Google Maps <span>↗</span></a>
        </div>
        <div className="visit-card"><span>KERALA</span><b>10.676° N<br />76.260° E</b><i>മുല്ലൂർക്കര</i></div>
      </section>

      <footer id="contact">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">✦</span><span><b>MANAKOTTUKAVU</b><small>മനക്കോട്ടുകാവ് · Mullurkara</small></span></a>
        <p>Temple committee contact, verified donation details, and offering booking information can be added here before launch.</p>
        <div><a href="#offerings">Offerings</a><a href="#donate">Donate</a><a href="#visit">Visit</a></div>
        <small>© {new Date().getFullYear()} Manakottukavu. With devotion, from Mullurkara.</small>
      </footer>
    </main>
  );
}
