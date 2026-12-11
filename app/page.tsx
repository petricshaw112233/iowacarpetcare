const services = [
  { title: "Carpet Cleaning", text: "Refresh the look and feel of the carpets in the rooms you use every day.", image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=85", alt: "Home floor being vacuumed during cleaning" },
  { title: "Upholstery Care", text: "Give sofas and favorite furniture a cleaner, more inviting feel.", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85", alt: "Comfortable sofa in a bright living room" },
  { title: "Area Rug Cleaning", text: "Help your rugs look their best and feel at home in your space.", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", alt: "Warm living room with a large area rug" },
];

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <a className="brand" href="#" aria-label="Iowa Carpet Care home"><span className="brandIcon">IC</span><span className="brandWords">IOWA <b>CARPET CARE</b></span></a>
        <nav className="mainNav" aria-label="Main navigation"><a href="#services">Services</a><a href="#difference">Why choose us</a><a href="#contact">Contact</a></nav>
        <a className="headerCta" href="#contact">Get a Free Quote <span>↗</span></a>
      </header>
      <section className="hero">
        <div className="heroCopy">
          <div className="eyebrow"><span /> A FRESHER HOME STARTS HERE</div>
          <h1>Love your home.<br /><em>Love your carpets.</em></h1>
          <p className="heroText">Bring comfort back to the rooms you love with thoughtful, professional carpet care from Iowa Carpet Care.</p>
          <div className="heroActions"><a className="primaryBtn" href="#contact">Request a Free Quote <span>→</span></a><a className="textBtn" href="#services">Explore our services <span>↓</span></a></div>
          <div className="heroNote"><span className="noteCheck">✓</span> A cleaner-feeling space, made simple.</div>
        </div>
        <div className="heroVisual" aria-label="A bright, welcoming living room">
          <div className="visualBlob" />
          <div className="photo photoMain"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=90" alt="Bright, welcoming living room with a clean soft carpet" /><div className="photoCaption"><span className="captionIcon">✦</span><span><b>Fresh feels good.</b><small>Make room for comfort.</small></span></div></div>
          <div className="photo photoFloat photoTop"><img src="https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=85" alt="Vacuum cleaner on a home floor" /><span className="floatLabel">CARE THAT SHOWS</span></div>
          <div className="photo photoFloat photoBottom"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=85" alt="Cozy living room with area rug" /><span className="sparkle">✦</span></div>
          <div className="roundStamp"><span>COMFORT<br />STARTS AT<br />HOME</span><b>✳</b></div>
        </div>
      </section>
      <section className="serviceRibbon"><span>CARPET CARE</span><i>✳</i><span>FRESHER SPACES</span><i>✳</i><span>COMFORT AT HOME</span><i>✳</i><span>IOWA CARPET CARE</span></section>
      <section className="servicesSection" id="services">
        <div className="sectionHeading"><div><div className="eyebrow"><span /> WHAT WE CAN HELP WITH</div><h2>Care for the spaces<br /><em>you live in.</em></h2></div><p>From the carpet under your feet to the furniture where you unwind, give your home a refresh with care that starts with the details.</p></div>
        <div className="serviceGrid">{services.map((service, index) => (<article className="serviceCard" key={service.title}><div className="serviceImage"><img src={service.image} alt={service.alt} loading="lazy" /><span className="serviceNumber">0{index + 1}</span></div><div className="serviceInfo"><div><h3>{service.title}</h3><p>{service.text}</p></div><a href="#contact" aria-label={`Ask about ${service.title}`}>↗</a></div></article>))}</div>
      </section>
      <section className="differenceSection" id="difference">
        <div className="differencePhoto"><img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1100&q=85" alt="Professional home cleaning in progress" loading="lazy" /><div className="photoBadge"><b>01</b><span>Thoughtful care<br />for your home</span></div></div>
        <div className="differenceCopy"><div className="eyebrow"><span /> THE IOWA CARPET CARE DIFFERENCE</div><h2>A little more care.<br /><em>A lot more comfort.</em></h2><p>Your home is personal. We believe carpet care should feel straightforward, respectful, and focused on the spaces that matter to you.</p><ul><li><span>✓</span> Friendly, attentive service</li><li><span>✓</span> Care for the details</li><li><span>✓</span> A home you feel good coming back to</li></ul><a className="primaryBtn" href="#contact">Let’s talk about your home <span>→</span></a></div>
      </section>
      <section className="gallerySection"><div className="galleryHeading"><div className="eyebrow"><span /> A FRESHER FEELING</div><h2>Make yourself<br /><em>right at home.</em></h2></div>
        <div className="galleryTrack">
          <div className="galleryTile tileOne"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85" alt="Sunlit, inviting home interior" loading="lazy" /></div>
          <div className="galleryTile tileTwo"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85" alt="Fresh modern living space" loading="lazy" /></div>
          <div className="galleryTile tileThree"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" alt="Comfortable living room and area rug" loading="lazy" /></div>
          <div className="galleryTile tileFour"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85" alt="Beautifully styled home interior" loading="lazy" /></div>
          <div className="galleryTile tileOne" aria-hidden="true"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy" /></div>
          <div className="galleryTile tileTwo" aria-hidden="true"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy" /></div>
          <div className="galleryTile tileThree" aria-hidden="true"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy" /></div>
          <div className="galleryTile tileFour" aria-hidden="true"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy" /></div>
        </div>
      </section>
      <section className="contactSection" id="contact"><div><div className="eyebrow"><span /> READY FOR A REFRESH?</div><h2>Let’s make home<br /><em>feel like home.</em></h2><p>Tell us what your space needs. We’d love to help you take the next step toward a fresher-feeling home.</p></div><a className="lightBtn" href="#services">Explore Our Services <span>↗</span></a></section>
      <footer className="siteFooter"><a className="brand footerBrand" href="#"><span className="brandIcon">IC</span><span className="brandWords">IOWA <b>CARPET CARE</b></span></a><span>Comfort starts at home.</span><small>© {new Date().getFullYear()} Iowa Carpet Care. All rights reserved.</small></footer>
    </main>
  );
}