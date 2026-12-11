const services = [
  { slug: "carpet-cleaning", title: "Carpet Cleaning", text: "A freshen-up for the floors your family uses every day.", image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=85", alt: "Carpet cleaning in a home" },
  { slug: "upholstery-cleaning", title: "Upholstery Cleaning", text: "Give sofas and upholstered furniture the care they deserve.", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85", alt: "Comfortable upholstered sofa in a living room" },
  { slug: "area-rug-cleaning", title: "Area Rug Cleaning", text: "Help the rugs that bring your rooms together look their best.", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", alt: "Area rug in a welcoming living room" },
];

const gallery = [
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
];

export default function Home() {
  return (
    <main>
      <div className="topBar"><span className="topBarLabel">IOWA CARPET CARE</span><span>CARPET CLEANING <i>•</i> UPHOLSTERY <i>•</i> AREA RUGS</span><span className="topBarMessage">Thoughtful care for the spaces you call home</span></div>
      <header className="siteHeader">
        <a className="brand" href="#" aria-label="Iowa Carpet Care home"><span className="brandMark" aria-hidden="true"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="9" fill="#171a16" stroke="#d7bd87" strokeWidth="2"/><path d="M13 17h38v27H13z" fill="none" stroke="#d7bd87" strokeWidth="2.4" strokeLinejoin="round"/><path d="M18 22h28M18 27h28M18 32h28M18 37h28" stroke="#d8c08d" strokeWidth="1.3" strokeLinecap="round" opacity=".8"/><path d="M22 17v27M42 17v27" stroke="#d8c08d" strokeWidth="1.5"/><path d="M13 48h38M27 12h10" stroke="#e4d1a7" strokeWidth="2.4" strokeLinecap="round"/><circle cx="32" cy="52" r="2" fill="#e4d1a7"/></svg></span><span className="brandType"><strong>IOWA</strong><span>CARPET CARE</span><small>FLOOR &amp; FABRIC CLEANING</small></span></a>
        <nav className="mainNav" aria-label="Main navigation"><a href="#services">Services</a><a href="#why-us">Why Choose Us</a><a href="#process">Our Approach</a></nav>
        <a className="headerCta" href="#contact">Get a Free Quote <span>↗</span></a>
        <details className="mobileMenu"><summary aria-label="Open navigation menu"><span></span><span></span><span></span></summary><nav aria-label="Mobile navigation"><a href="#services">Services</a><a href="#why-us">Why Choose Us</a><a href="#process">Our Approach</a><a href="#contact">Get a Free Quote ↗</a></nav></details>
      </header>

      <section className="hero">
        <div className="heroCopy">
          <div className="eyebrow"><span /> A FRESHER HOME STARTS HERE</div>
          <h1>Bring back the<br /><em>feeling of fresh.</em></h1>
          <p className="heroText">Carpets, rugs, and furniture are part of everyday life. Give them a little extra care with Iowa Carpet Care.</p>
          <div className="heroActions"><a className="primaryBtn" href="#contact">Request a Free Quote <span>→</span></a><a className="textBtn" href="#services">Explore Cleaning Services <span>↓</span></a></div>
          <div className="heroNote"><span className="noteCheck">✓</span> Residential carpet and home-surface care</div>
        </div>
        <div className="heroVisual" aria-label="Fresh, welcoming home interior">
          <div className="visualBlob" />
          <div className="photo photoMain"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=90" alt="Bright, comfortable living room with area rug" /><div className="photoCaption"><span className="captionIcon">✦</span><span><b>Feel good at home.</b><small>Fresh spaces start with care.</small></span></div></div>
          <div className="photo photoFloat photoTop"><img src="https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=85" alt="Carpet cleaning in progress" /><span className="floatLabel">CARE FOR YOUR CARPETS</span></div>
          <div className="photo photoFloat photoBottom"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=85" alt="Cozy living room with rug" /><span className="sparkle">✦</span></div>
          <div className="roundStamp"><span>COMFORT<br />STARTS AT<br />HOME</span><b>✳</b></div>
        </div>
      </section>

      <section className="serviceRibbon"><span>CARPET CARE</span><i>✳</i><span>UPHOLSTERY</span><i>✳</i><span>AREA RUGS</span><i>✳</i><span>FRESHER SPACES</span></section>

      <section className="servicesSection" id="services">
        <div className="sectionHeading"><div><div className="eyebrow"><span /> CLEANING FOR THE SPACES THAT MATTER</div><h2>More than clean carpets.<br /><em>More comfort at home.</em></h2></div><p>Explore the services designed around the surfaces you live with every day. Choose the care your home needs.</p></div>
        <div className="serviceGrid">{services.map((service, index) => (<article className="serviceCard" key={service.title}><div className="serviceImage"><img src={service.image} alt={service.alt} loading="lazy" /><span className="serviceNumber">0{index + 1}</span></div><div className="serviceInfo"><div><h3>{service.title}</h3><p>{service.text}</p><a className="serviceExploreText" href={`/services/${service.slug}`}>Explore service details ↗</a></div><a href={`/services/${service.slug}`} aria-label={`Explore ${service.title}`}>↗</a></div></article>))}</div>
      </section>

      <section className="whySection" id="why-us">
        <div className="whyImage"><img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1100&q=85" alt="Home cleaning professional caring for a living space" loading="lazy" /><div className="whyImageTag"><span>IOWA CARPET CARE</span><b>Care starts<br />with the details.</b></div></div>
        <div className="whyCopy"><div className="eyebrow"><span /> THE IOWA CARPET CARE APPROACH</div><h2>Care that fits<br /><em>your home.</em></h2><p>Your home is personal. We believe choosing a cleaning service should feel simple, clear, and comfortable from the first conversation.</p><div className="benefitList"><div><b>01</b><span><strong>Personal attention</strong><small>Tell us what matters most in your home.</small></span></div><div><b>02</b><span><strong>Careful service</strong><small>Thoughtful care for carpets and furnishings.</small></span></div><div><b>03</b><span><strong>A fresher-feeling space</strong><small>Enjoy the rooms you live in every day.</small></span></div></div><a className="primaryBtn" href="#contact">Talk About Your Cleaning Needs <span>→</span></a></div>
      </section>

      <section className="processSection" id="process">
        <div className="processIntro"><div className="eyebrow"><span /> A SIMPLE WAY TO GET STARTED</div><h2>From everyday mess<br /><em>to a fresher home.</em></h2><p>Getting started should be straightforward. Here’s how to take the next step with Iowa Carpet Care.</p></div>
        <div className="processSteps"><article><span>01</span><h3>Tell us what needs care</h3><p>Share which rooms, carpets, rugs, or furniture you’d like help with.</p></article><article><span>02</span><h3>Discuss your service</h3><p>Connect with Iowa Carpet Care to talk through your cleaning needs.</p></article><article><span>03</span><h3>Enjoy your space</h3><p>Look forward to spending time in a home that feels refreshed.</p></article></div>
      </section>

      <section className="gallerySection"><div className="galleryHeading"><div className="eyebrow"><span /> A LITTLE HOME INSPIRATION</div><h2>Make room for<br /><em>the good stuff.</em></h2><p>Comfortable rooms. Welcoming spaces. A home that feels like yours.</p></div><div className="galleryTrack">{[...gallery,...gallery].map((src,index)=><div className={`galleryTile tile${(index%4)+1}`} key={index}><img src={src} alt={index<4 ? "Welcoming home interior inspiration" : ""} loading="lazy" aria-hidden={index>=4 ? true : undefined}/></div>)}</div></section>

      <section className="contactSection" id="contact"><div><div className="eyebrow"><span /> READY FOR A FRESHER SPACE?</div><h2>Let’s talk about<br /><em>your home.</em></h2><p>Have carpets, rugs, or furniture that need attention? Reach out to Iowa Carpet Care to discuss the right service for your space.</p></div><a className="lightBtn" href="#services">Explore Services <span>↗</span></a></section>
      <footer className="siteFooter"><a className="brand footerBrand" href="#" aria-label="Iowa Carpet Care home"><span className="brandMark" aria-hidden="true"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="9" fill="#171a16" stroke="#d7bd87" strokeWidth="2"/><path d="M13 17h38v27H13z" fill="none" stroke="#d7bd87" strokeWidth="2.4" strokeLinejoin="round"/><path d="M18 22h28M18 27h28M18 32h28M18 37h28" stroke="#d8c08d" strokeWidth="1.3" strokeLinecap="round" opacity=".8"/><path d="M22 17v27M42 17v27" stroke="#d8c08d" strokeWidth="1.5"/><path d="M13 48h38M27 12h10" stroke="#e4d1a7" strokeWidth="2.4" strokeLinecap="round"/><circle cx="32" cy="52" r="2" fill="#e4d1a7"/></svg></span><span className="brandType"><strong>IOWA</strong><span>CARPET CARE</span><small>FLOOR &amp; FABRIC CLEANING</small></span></a><span>Thoughtful care for the spaces you call home.</span><small>© {new Date().getFullYear()} Iowa Carpet Care. All rights reserved.</small></footer>
    </main>
  );
}