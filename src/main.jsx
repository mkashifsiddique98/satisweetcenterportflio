import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { menu } from './menuData.js';
import '../styles.css';

const highlights = [
  ['starters', 'Samosa'], ['starters', 'Papri Chaat'], ['offers', 'Chole Bhature'],
  ['roti', 'Aloo Paratha'], ['sweets', 'Jalebi'], ['sweets', 'Rasmalai'],
  ['drinks', 'Mango Lassi'], ['starters', 'Paneer Pakora']
];

function Brand({ href, footer = false }) {
  return <a className={`brand${footer ? ' footer-brand' : ''}`} href={href} aria-label="Sati's Sweet Centre home">
    <span className="brand-mark">S<span>✦</span></span>
    <span className="brand-copy"><strong>Sati's</strong><small>SWEET CENTRE</small></span>
  </a>;
}

function Header({ menuPage }) {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState(window.location.hash || '#home');

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash || '#home');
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

function Card({ category, name, price, featured = false }) {
  return <article className={featured ? 'featured-card' : 'menu-item featured-card'}>
    <span>{category}</span>
    {featured ? <h3>{name}</h3> : <span className="menu-item-name">{name}</span>}
    <strong>{price}</strong>
  </article>;
}

function Menu({ menuPage }) {
  const [selected, setSelected] = useState('all');
  const layoutRef = useRef(null);
  const sidebarRef = useRef(null);
  const contentRef = useRef(null);
  const visible = selected === 'all' ? menu : menu.filter(category => category.id === selected);

  function selectCategory(id) {
    const contentIsAboveFilters = contentRef.current.getBoundingClientRect().top < sidebarRef.current.getBoundingClientRect().bottom;
    setSelected(id);
    if (contentIsAboveFilters) {
      requestAnimationFrame(() => layoutRef.current?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start'
      }));
    }
  }

  return <section className="menu-section section" id="menu"><div className="container">
    {menuPage ? <div className="center-heading"><h1>Our Menu</h1><Ornament /><p>From savoury favourites to sweet treats, there's always something delicious waiting for you.</p></div> :
      <div className="section-heading menu-heading"><div><div className="eyebrow"><span></span> SOMETHING FOR EVERY CRAVING</div><h2>Made to be <em>enjoyed.</em></h2></div><p>From savoury favourites to sweet treats, there's always something delicious waiting for you.</p></div>}
    <div className="menu-layout" ref={layoutRef}>
      <aside className="menu-sidebar" aria-label="Menu categories" ref={sidebarRef}>
        <div className="sidebar-title">THE MENU <span>✳</span></div>
        <div className="category-list">{[{ id: 'all', title: 'View All' }, ...menu].map(category =>
          <button key={category.id} type="button" data-category={category.id} className={selected === category.id ? 'active' : ''} aria-pressed={selected === category.id} onClick={() => selectCategory(category.id)}>{category.title}</button>)}</div>
      </aside>
      <div className="menu-content" ref={contentRef}><div className="menu-groups">
        {visible.map(category => <section className="menu-group" key={`${selected}-${category.id}`}>
          <h4>{category.title}</h4><div className="menu-divider" aria-hidden="true">◆</div>
          {category.subtitle && <p className="menu-subtitle">{category.subtitle}</p>}
          {(category.groups || [{ items: category.items }]).map(group => <React.Fragment key={group.title || category.id}>
            {group.title && <h5>{group.title}</h5>}
            <div className="item-grid">{group.items.map(([name, price]) => <Card key={name} category={category.title} name={name} price={price} />)}</div>
          </React.Fragment>)}
        </section>)}
      </div><div className="menu-disclaimer">Prices shown in GBP. <span>†</span> Please confirm these prices with us; flyer verification is pending. Availability may vary.</div></div>
    </div>
    <div className="menu-bottom"><p>Ready to order? We'd love to hear from you.</p><a href="tel:01212310202">CALL US TO ORDER <span>↗</span></a></div>
  </div></section>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-image" role="img" aria-label="Freshly prepared South Asian food"></div><div className="hero-overlay"></div>
    <div className="container hero-content">
      <div className="hero-badge">✦ &nbsp; PURE VEGETARIAN</div><h1>Sati's Sweet<br /><em>Centre</em></h1>
      <div className="hero-ornament" aria-hidden="true"><span></span>◆<span></span></div>
      <p className="hero-description">Pure Vegetarian <span>•</span> Freshly Prepared <span>•</span><br className="mobile-break" /> Made With Love, Served With Taste</p>
      <div className="hero-actions"><a className="button button-gold" href="tel:01212310202">Order by Phone <span>↗</span></a><a className="button button-outline" href="#menu">Explore Menu <span>↓</span></a></div>
      <div className="hero-foot"><span className="vegetarian-icon">✿</span><span><strong>100% vegetarian</strong><br />Always fresh, always flavourful.</span></div>
    </div><div className="hero-side">SWEETS <span>✦</span> STREET FOOD <span>✦</span> TAKEAWAY</div>
  </section>;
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
    <div className="promise-strip"><div className="container promise-inner"><span><b>✳</b> Pure vegetarian, always</span><span><b>✳</b> Freshly prepared favourites</span><span><b>✳</b> A little something for everyone</span></div></div>
    <section className="intro section container" id="about">
      <div className="intro-image-wrap"><img src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1100&q=85" alt="Golden, freshly prepared samosas" loading="lazy" /><div className="image-stamp"><span>MADE WITH</span><strong>Love</strong><span>✦ &amp; A LITTLE SPICE ✦</span></div><div className="image-caption">A taste worth sharing <span>✳</span></div></div>
      <div className="intro-copy"><div className="eyebrow"><span></span> WELCOME TO SATI'S</div><h2>Food that feels<br />like <em>home.</em></h2><p className="lead">Good food has a way of bringing people together.</p><p>From the first bite of a crispy samosa to the last spoonful of something sweet, we're here for the little moments that deserve a lot of flavour.</p><p>Discover comforting curries, irresistible chaat and traditional sweets, all lovingly prepared and entirely vegetarian.</p><a className="text-link" href="#menu">GET TO KNOW OUR MENU <span>↗</span></a></div>
    </section>
  </>;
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
  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=279+Londonderry+Road+UK';
  return <section className="visit section" id="visit"><div className="container">
    <div className="center-heading visit-heading"><h2>Find Us</h2><Ornament /><p>Pop in for a treat, pick up a takeaway, or give us a call. We can't wait to welcome you.</p></div>
    <div className="visit-info">
      <div className="info-row"><span className="info-icon">⌖</span><div><h3>Our Location</h3><p>279 Londonderry Road</p><a href={mapUrl} target="_blank" rel="noopener noreferrer">Get directions ↗</a><p className="hours">Opening hours: please call us for current hours.</p></div></div>
      <div className="info-row"><span className="info-icon">☎</span><div><h3>Order &amp; Enquiries</h3><p><a href="tel:01212310202">0121 231 0202</a><br /><a href="tel:07777351616">07777 351616</a></p></div></div>
      <div className="info-row"><span className="info-icon">✦</span><div><h3>Follow Us</h3><p>@satisweetcentre</p><div className="social-row"><SocialLinks /></div></div></div>
    </div>
    <div className="map-wrap"><iframe title="Map showing 279 Londonderry Road" src="https://maps.google.com/maps?q=279%20Londonderry%20Road%20UK&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe><a href={mapUrl} target="_blank" rel="noopener noreferrer">OPEN IN MAPS ↗</a></div>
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
    <form id="enquiry-form" onSubmit={submit}><div className="form-row"><label>Your name<input name="name" autoComplete="name" required placeholder="Your name" /></label><label>I'm interested in<select name="service" defaultValue="" required><option value="">Please select</option><option>Catering &amp; Events</option><option>Tiffin Service</option><option>Other enquiry</option></select></label></div><label>Tell us a little more<textarea name="message" rows="3" required placeholder="Date, number of guests, or anything else we should know..."></textarea></label><button className="button button-maroon" type="submit">Continue to text message <span>↗</span></button><small>This opens your messaging app with your enquiry ready to send. Standard messaging rates may apply.</small></form>
  </div></section>;
}

function Footer({ menuPage }) {
  const prefix = menuPage ? '../index.html' : '';
  return <footer><div className="container footer-main">
    <div><Brand href={`${prefix}#home`} footer /><p>Made With Love, Served With Taste.</p><span className="footer-badge">PURE VEGETARIAN</span></div>
    <div><h3>Quick Links</h3><nav className="footer-links" aria-label="Footer links"><a href={`${prefix}#home`}>Home</a><a href={menuPage ? 'index.html' : '#menu'}>Full Menu</a><a href={`${prefix}#catering`}>Catering &amp; Tiffin</a><a href={`${prefix}#visit`}>Find Us</a></nav></div>
    <div><h3>Get In Touch</h3><div className="footer-links"><span>279 Londonderry Road</span><a href="tel:01212310202">0121 231 0202</a><a href="tel:07777351616">07777 351616</a><div className="footer-social"><SocialLinks /></div></div></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Sati's Sweet Centre. All rights reserved.</span><span>PURE VEGETARIAN <b>✦</b> MADE WITH LOVE</span></div></footer>;
}

function App({ menuPage }) {
  useLayoutEffect(() => {
    if (!menuPage && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
  }, [menuPage]);

  return <><Header menuPage={menuPage} /><main>{menuPage ? <Menu menuPage /> : <><Hero /><Featured /><Intro /><Catering /><Menu /><Visit /><Enquiry /></>}</main><Footer menuPage={menuPage} /></>;
}

const root = document.getElementById('root');
createRoot(root).render(<App menuPage={root.dataset.page === 'menu'} />);
