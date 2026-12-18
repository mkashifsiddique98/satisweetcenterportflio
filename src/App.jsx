import React, { useEffect, useState } from 'react';
import { menu } from './menuData.js';

const highlights = [
  ['starters', 'Samosa'], ['starters', 'Papri Chaat'], ['offers', 'Chole Bhature'],
  ['roti', 'Aloo Paratha'], ['sweets', 'Jalebi'], ['sweets', 'Rasmalai'],
  ['drinks', 'Mango Lassi'], ['starters', 'Paneer Pakora']
];

const categoryImages = {
  starters: 'menu-samosa',
  curries: 'menu-curries',
  rice: 'menu-rice',
  offers: 'menu-chole-bhature',
  sweets: 'menu-jalebi',
  roti: 'menu-aloo-paratha',
  snacks: 'menu-snacks',
  drinks: 'menu-mango-lassi'
};

function Brand({ href, footer = false }) {
  return <a className={`brand${footer ? ' footer-brand' : ''}`} href={href} aria-label="Sati's Sweet Centre home">
    <span className="brand-mark">S<span>✦</span></span>
    <span className="brand-copy"><strong>Sati's</strong><small>SWEET CENTRE</small></span>
  </a>;
}

function Header({ menuPage }) {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState('#home');

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash || '#home');
    updateHash();
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);

  const prefix = menuPage ? '../index.html' : '';
  return <header className="site-header">
    <div className="nav-wrap container">
      <Brand href={`${prefix}#home`} />
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}><span></span><span></span><span></span></button>
      <nav id="primary-nav" className={`navigation${open ? ' open' : ''}`} aria-label="Main navigation" onClick={event => { if (event.target.closest('a')) setOpen(false); }}>
        <a href={`${prefix}#home`} aria-current={!menuPage && hash === '#home' ? 'page' : undefined}>Home</a>
        <a href={`${prefix}#story`} aria-current={!menuPage && hash === '#story' ? 'page' : undefined}>Our Story</a>
        <a href={menuPage ? 'index.html' : '#menu'} aria-current={menuPage || hash === '#menu' ? 'page' : undefined}>Our Menu</a>
        <a href={`${prefix}#catering`} aria-current={!menuPage && hash === '#catering' ? 'page' : undefined}>Catering &amp; Tiffin</a>
        <a href={`${prefix}#visit`} aria-current={!menuPage && hash === '#visit' ? 'page' : undefined}>Find Us</a>
        <a className="nav-call" href="tel:01212310202"><span aria-hidden="true">☎</span> Call to Order <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>;
}

function Ornament() {
  return <div className="ornament" aria-hidden="true"><span></span>· ─ ◆ ─ ·<span></span></div>;
}

// TODO: Add verified popular item names once supplied.
const popularItems = [];

function Card({ category, name, price, featured = false }) {
  const perKg = price.endsWith(' / kg');
  return <article className={featured ? 'featured-card' : 'menu-item featured-card'}>
    {featured && <img className="menu-photo photo-slot" src={`/images/menu-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`} alt={`Illustration of ${name}`} width="640" height="640" loading="lazy" />}
    <span>{category}</span>
    {featured ? <h3>{name}</h3> : <span className="menu-item-name">{name}</span>}
    {popularItems.includes(name) && <span className="popular-badge">Popular</span>}
    <strong>{perKg ? <>{price.slice(0, -5)} <span className="price-unit">per kg</span></> : price}</strong>
  </article>;
}

function Menu({ menuPage }) {
  const CategoryHeading = menuPage ? 'h2' : 'h3';
  const GroupHeading = menuPage ? 'h3' : 'h4';
  return <section className="menu-section section" id="menu"><div className="container">
    {menuPage ? <div className="center-heading"><h1>Our Menu</h1><Ornament /><p>From savoury favourites to sweet treats, there's always something delicious waiting for you.</p></div> :
      <div className="section-heading menu-heading"><div><div className="eyebrow"><span></span> SOMETHING FOR EVERY CRAVING</div><h2>Made to be <em>enjoyed.</em></h2></div><p>From savoury favourites to sweet treats, there's always something delicious waiting for you.</p></div>}
    <div className="menu-layout">
      <nav className="menu-sidebar" aria-label="Menu categories">
        <div className="sidebar-title">THE MENU <span>✳</span></div>
        <div className="category-list">{menu.map(category =>
          <a key={category.id} href={`#menu-${category.id}`}>{category.title}</a>)}</div>
      </nav>
      <div className="menu-content"><div className="menu-groups">
        {menu.map(category => <section className="menu-group" id={`menu-${category.id}`} key={category.id}>
          <div className="menu-category-banner">
            <img src={`/images/${categoryImages[category.id]}.webp`} alt="" width="640" height="640" loading="lazy" />
            <div className="menu-category-copy">
              <CategoryHeading>{category.title}</CategoryHeading><div className="menu-divider" aria-hidden="true">◆</div>
              {category.subtitle && <p className="menu-subtitle">{category.subtitle}</p>}
            </div>
          </div>
          {(category.groups || [{ items: category.items }]).map(group => <React.Fragment key={group.title || category.id}>
            {group.title && <GroupHeading className="group-heading">{group.title}</GroupHeading>}
            <div className="item-grid">{group.items.map(([name, price]) => <Card key={name} category={category.title} name={name} price={price} />)}</div>
          </React.Fragment>)}
        </section>)}
      </div><div className="menu-disclaimer">Prices shown in GBP. Availability may vary.</div></div>
    </div>
    <div className="menu-bottom"><p>Ready to order? We'd love to hear from you.</p><a href="tel:01212310202">CALL US TO ORDER <span>↗</span></a></div>
  </div></section>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-image" role="img" aria-label="Illustration of Indian sweets and savoury dishes"></div><div className="hero-overlay"></div>
    <div className="container hero-content">
      <div className="hero-badge">✦ &nbsp; PURE VEGETARIAN</div><h1>Sati's Sweet<br /><em>Centre</em></h1>
      <div className="hero-ornament" aria-hidden="true"><span></span>◆<span></span></div>
      <p className="hero-description">Sweets <span>•</span> Street Food <span>•</span> Takeaway<br className="mobile-break" /> Made With Love, Served With Taste</p>
      <div className="hero-actions"><a className="button button-gold" href="tel:01212310202">Order by Phone <span>↗</span></a><a className="button button-outline" href="#menu">Explore Menu <span>↓</span></a></div>
      <div className="hero-foot"><span className="vegetarian-icon">✿</span><span>Freshly prepared favourites<br />for every occasion.</span></div>
    </div><div className="hero-side">SWEETS <span>✦</span> STREET FOOD <span>✦</span> TAKEAWAY</div>
  </section>;
}

function Story() {
  return <section className="story section" id="story"><div className="container story-grid">
    <figure className="story-image"><img className="story-photo photo-slot" src="/images/menu-jalebi.webp" alt="Illustration of golden jalebi sweets" width="640" height="640" loading="lazy" /></figure>
    <div className="story-copy"><div className="eyebrow"><span></span> OUR STORY</div><h2>Our Story ❤️</h2>
      <p>Sati’s Sweet Centre was born from a lifelong passion for cooking, a love of traditional Punjabi food and a dream that Dad, Sati, had held close for many years.</p>
      <p>Dad’s love for cooking began over 35 years ago, when he first came to the UK and spent some time living on his own. Having to prepare his own meals soon became something much more than a necessity. He developed a real passion for cooking, taking pride in getting every flavour just right and always believing that good food should be made with care, patience and attention to detail.</p>
      <details className="story-more">
      <summary><span className="story-read-more">Read our full story</span><span className="story-read-less">Show less</span></summary>
      <p>Mum brought her own wealth of experience to the family business, having spent around five to six years working in a samosa factory. During that time, she developed her skills and learnt the traditional methods and techniques behind making Punjabi savoury snacks.</p>
      <p>Together, their experience, knowledge and passion laid the foundations for Sati’s Sweet Centre.</p>
      <p>The food we make is deeply rooted in our family traditions. Our curries and Punjabi savoury snacks are inspired by the recipes and flavours we grew up with as children. They are the same dishes we continue to make and enjoy in our own home today, just as Mum and Dad always did. From freshly prepared curries, samosas and pakore to traditional Indian sweets, stuffed parathas and much more, everything is made fresh with care.</p>
      <p>For Dad, opening Sati’s Sweet Centre has always been about more than simply serving food. It has been a dream to share the flavours he loves with the wider community. He has always believed that good food has a special way of bringing families and friends together, creating memories and making people feel at home.</p>
      <p>Now, we’re proud to bring that dream to life as a family, sharing a little piece of our home, our traditions and our love of Punjabi food with you.</p>
      <p>From our family kitchen to your table, we're sharing the flavours, traditions and recipes that have been part of our home for generations. Because we believe good food brings people together. We welcome you to Sati’s Sweet Centre. ❤️</p>
      </details>
      <a className="text-link" href="#visit">COME FIND US <span>↗</span></a>
    </div>
  </div></section>;
}

function Featured() {
  return <section className="featured section" aria-labelledby="featured-title"><div className="container">
    <div className="center-heading"><h2 id="featured-title">A Taste of What's On</h2><Ornament /><p>From golden jalebis to freshly made chaat — a little something for every craving.</p></div>
    <div className="featured-grid">{highlights.map(([id, name]) => {
      const category = menu.find(item => item.id === id);
      const items = category.items || category.groups.flatMap(group => group.items);
      const [, price] = items.find(item => item[0] === name);
      return <Card key={name} category={category.title} name={name} price={price} featured />;
    })}</div>
    <div className="center-action"><a className="button button-maroon" href="menu/index.html">View Full Menu <span>→</span></a></div>
  </div></section>;
}

function Intro() {
  return <>
    <div className="promise-strip"><div className="container promise-inner"><span><b>✳</b> Sweets to share</span><span><b>✳</b> Freshly prepared favourites</span><span><b>✳</b> A little something for everyone</span></div></div>
    <section className="intro section container" id="about">
      <div className="intro-image-wrap"><img className="intro-photo photo-slot" src="/images/menu-samosa.webp" alt="Illustration of samosas with chutney" width="640" height="640" loading="lazy" /><div className="image-stamp"><span>MADE WITH</span><strong>Love</strong><span>✦ &amp; A LITTLE SPICE ✦</span></div><div className="image-caption">A taste worth sharing <span>✳</span></div></div>
      <div className="intro-copy"><div className="eyebrow"><span></span> WELCOME TO SATI'S</div><h2>Food that feels<br />like <em>home.</em></h2><p className="lead">Good food has a way of bringing people together.</p><p>From the first bite of a crispy samosa to the last spoonful of something sweet, we're here for the little moments that deserve a lot of flavour.</p><p>Discover comforting curries, chaat and traditional sweets, ready to enjoy or take away.</p><a className="text-link" href="#menu">GET TO KNOW OUR MENU <span>↗</span></a></div>
    </section>
  </>;
}

function SharingBand() {
  return <div className="sharing-band"><p>From everyday tiffin to celebrations, there's always room at the table for good food.</p></div>;
}

function Catering() {
  return <section className="catering section" id="catering"><div className="container">
    <div className="center-heading catering-header"><h2>Catering, Events &amp; Tiffin</h2><Ornament /><p>Whether it's a special celebration or a little everyday comfort, let us take care of the food.</p></div>
    <div className="service-grid">
      <article className="service-card"><div className="service-number">01 <span>✳</span></div><p className="service-kicker">FOR YOUR SPECIAL MOMENTS</p><h3>Catering &amp; Events</h3><p>Make your next occasion extra memorable with bespoke vegetarian catering, made for sharing.</p><p className="service-detail">Speak to management for custom pricing.</p><a href="#enquire">ENQUIRE ABOUT CATERING <span>↗</span></a></article>
      <article className="service-card service-card-light"><div className="service-number">02 <span>✳</span></div><p className="service-kicker">A LITTLE COMFORT, EVERY DAY</p><h3>Tiffin Service</h3><p>Enjoy freshly prepared vegetarian goodness throughout the week with our tiffin service.</p><div className="tiffin-prices"><span>DAILY <strong>from £8.00</strong></span><span>WEEKLY <strong>from £40.00</strong></span></div><a href="#enquire">ASK ABOUT TIFFIN <span>↗</span></a></article>
    </div>
  </div></section>;
}

function SocialLinks() {
  return <><a href="https://www.instagram.com/satisweetcentre/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.facebook.com/satisweetcentre" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.tiktok.com/@satisweetcentre" target="_blank" rel="noopener noreferrer">TikTok</a></>;
}

function Visit() {
  // TODO: Add the confirmed postcode to the address and both map URLs.
  const address = '279 Londonderry Road, Birmingham, UK';
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  return <section className="visit section" id="visit"><div className="container">
    <div className="center-heading visit-heading"><h2>Find Us</h2><Ornament /><p>Pop in for a treat, pick up a takeaway, or give us a call. We can't wait to welcome you.</p></div>
    <div className="visit-info">
      <div className="info-row"><span className="info-icon">⌖</span><div><h3>Our Location</h3><p>279 Londonderry Road<br />Birmingham, [postcode]</p><a className="visit-action" href={mapUrl} target="_blank" rel="noopener noreferrer">Get directions ↗</a></div></div>
      <div className="info-row"><span className="info-icon">☎</span><div><h3>Order &amp; Enquiries</h3><p><a href="tel:01212310202">0121 231 0202</a><br /><a href="tel:07777351616">07777 351616</a></p></div></div>
      <div className="info-row"><span className="info-icon">✦</span><div><h3>Follow Us</h3><p>@satisweetcentre</p><div className="social-row"><SocialLinks /></div></div></div>
    </div>
    {/* TODO: Replace the placeholders with confirmed Monday–Sunday opening hours. */}
    <div className="hours-panel"><h3>Opening Hours</h3><p>Monday–Sunday: [opening hours]</p></div>
    {/* TODO: Add two or three genuine customer quotes or a verified Google rating. */}
    <div className="reviews-placeholder"><h3>What Our Customers Say</h3><p>[Customer reviews or Google rating to be added]</p></div>
    <div className="map-wrap"><iframe title="Map showing 279 Londonderry Road, Birmingham" src={embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe><a href={mapUrl} target="_blank" rel="noopener noreferrer">OPEN IN MAPS ↗</a></div>
    <p className="visit-signoff">We look forward to seeing you at Sati's.</p>
  </div></section>;
}

function Enquiry() {
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello Sati's Sweet Centre, my name is ${data.get('name')}. I'm interested in ${data.get('service')}.\n\n${data.get('message')}`;
    window.location.href = `sms:07777351616?body=${encodeURIComponent(message)}`;
  }
  return <section className="enquiry-section" id="enquire"><div className="container enquiry-grid">
    <div><div className="eyebrow"><span></span> LET'S MAKE IT SPECIAL</div><h2>Let's talk <em>food.</em></h2><p>Planning something special or curious about our tiffin service? Tell us a little about it and we'll be happy to help.</p><p className="enquiry-phone">Prefer a chat? <a href="tel:07777351616">07777 351616 ↗</a></p></div>
    <form id="enquiry-form" onSubmit={submit}><div className="form-row"><label>Your name<input name="name" autoComplete="name" required placeholder="Your name" /></label><label>I'm interested in<select name="service" defaultValue="" required><option value="">Please select</option><option>Catering &amp; Events</option><option>Tiffin Service</option><option>Other enquiry</option></select></label></div><label>Tell us a little more<textarea name="message" rows="3" required placeholder="Date, number of guests, or anything else we should know..."></textarea></label><div className="enquiry-actions"><button className="button button-maroon" type="submit">Continue to text message <span>↗</span></button>{/* TODO: Add a WhatsApp link when the verified number is supplied. */}<button className="button button-whatsapp" type="button" disabled>WhatsApp (coming soon)</button></div><small>This opens your messaging app with your enquiry ready to send. Standard messaging rates may apply. Without JavaScript, <a href="sms:07777351616">text us directly</a>.</small></form>
  </div></section>;
}

function Footer({ menuPage }) {
  const prefix = menuPage ? '../index.html' : '';
  return <footer><div className="container footer-main">
    <div><Brand href={`${prefix}#home`} footer /><p>Made With Love, Served With Taste.</p></div>
    <div><h3>Quick Links</h3><nav className="footer-links" aria-label="Footer links"><a href={`${prefix}#home`}>Home</a><a href={`${prefix}#story`}>Our Story</a><a href={menuPage ? 'index.html' : '#menu'}>Full Menu</a><a href={`${prefix}#catering`}>Catering &amp; Tiffin</a><a href={`${prefix}#visit`}>Find Us</a></nav></div>
    <div><h3>Get In Touch</h3><div className="footer-links"><span>279 Londonderry Road</span><a href="tel:01212310202">0121 231 0202</a><a href="tel:07777351616">07777 351616</a><div className="footer-social"><SocialLinks /></div></div></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Sati's Sweet Centre. All rights reserved.</span><span>SWEETS <b>✦</b> STREET FOOD <b>✦</b> TAKEAWAY</span></div></footer>;
}

export default function App({ menuPage }) {
  useEffect(() => {
    if (!menuPage && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
  }, [menuPage]);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.story-grid, .featured-grid, .intro-copy, .service-grid, .visit-info').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <><Header menuPage={menuPage} /><main>{menuPage ? <Menu menuPage /> : <><Hero /><Story /><Featured /><Intro /><SharingBand /><Catering /><Menu /><Visit /><Enquiry /></>}</main><Footer menuPage={menuPage} /></>;
}
