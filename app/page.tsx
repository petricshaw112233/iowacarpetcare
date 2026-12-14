import Link from "next/link";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";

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
      <SiteHeader />

      <section className="hero">
        <div className="heroCopy">
          <div className="eyebrow"><span /> RESIDENTIAL &amp; COMMERCIAL SERVICES</div>
          <h1>A higher standard of<br /><em>floor &amp; fabric care.</em></h1>
          <p className="heroText">Professional carpet, upholstery, and area rug care for residential and commercial properties. Explore our services and speak with our team about a cleaning plan for your space.</p>
          <div className="heroActions"><a className="primaryBtn" href="#contact">Request a Free Quote <span>→</span></a><a className="textBtn" href="#services">Explore Cleaning Services <span>↓</span></a></div>
          <div className="heroNote"><span className="noteCheck">✓</span> Residential &amp; commercial cleaning services across 20 major Iowa communities</div>
        </div>
        <div className="heroVisual" aria-label="Fresh, welcoming home interior">
          <div className="visualBlob" />
          <div className="photo photoMain"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=90" alt="Bright, comfortable living room with area rug" /><div className="photoCaption"><span className="captionIcon">✦</span><span><b>Feel good at home.</b><small>Fresh spaces start with care.</small></span></div></div>
          <div className="photo photoFloat photoTop"><img src="https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=85" alt="Carpet cleaning in progress" /><span className="floatLabel">CARE FOR YOUR CARPETS</span></div>
          <div className="photo photoFloat photoBottom"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=85" alt="Cozy living room with rug" /><span className="sparkle">✦</span></div>
          <div className="roundStamp"><span>COMFORT<br />STARTS AT<br />HOME</span><b>✳</b></div>
        </div>
      </section>

      <section className="serviceRibbon"><Link href="/services/carpet-cleaning">CARPET CLEANING</Link><i>✳</i><Link href="/services/upholstery-cleaning">UPHOLSTERY</Link><i>✳</i><Link href="/services/area-rug-cleaning">AREA RUGS</Link><i>✳</i><Link href="/commercial-cleaning">COMMERCIAL CARPET CARE</Link></section>

      <section className="servicesSection" id="services">
        <div className="sectionHeading"><div><div className="eyebrow"><span /> CLEANING FOR THE SPACES THAT MATTER</div><h2>Specialist care for<br /><em>interior surfaces.</em></h2></div><p>Explore dedicated service information for carpet, upholstery, and area rug cleaning, with options for residential and commercial properties.</p></div>
        <div className="serviceGrid">{services.map((service, index) => (<article className="serviceCard" key={service.title}><div className="serviceImage"><img src={service.image} alt={service.alt} loading="lazy" /><span className="serviceNumber">0{index + 1}</span></div><div className="serviceInfo"><div><h3>{service.title}</h3><p>{service.text}</p><a className="serviceExploreText" href={`/services/${service.slug}`}>Explore service details ↗</a></div><a href={`/services/${service.slug}`} aria-label={`Explore ${service.title}`}>↗</a></div></article>))}</div>
      </section>

      <section className="whySection" id="why-us">
        <div className="whyImage"><img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1100&q=85" alt="Home cleaning professional caring for a living space" loading="lazy" /><div className="whyImageTag"><span>IOWA CARPET CARE</span><b>Care starts<br />with the details.</b></div></div>
        <div className="whyCopy"><div className="eyebrow"><span /> THE IOWA CARPET CARE APPROACH</div><h2>A considered process.<br /><em>Professional results.</em></h2><p>Every surface has different material and maintenance requirements. We begin by understanding the space, identifying areas of concern, and discussing the most suitable service approach.</p><div className="benefitList"><div><b>01</b><span><strong>Understand the surface</strong><small>Share the carpet, rug, or fabric type if known.</small></span></div><div><b>02</b><span><strong>Discuss the concern</strong><small>Point out stains, odors, and high-traffic areas.</small></span></div><div><b>03</b><span><strong>Plan the next step</strong><small>Get clear information before arranging service.</small></span></div></div><a className="primaryBtn" href="#contact">Request Service Information <span>→</span></a></div>
      </section>

      <section className="commercialFeature">
        <div>
          <div className="eyebrow"><span /> FOR WORKPLACES &amp; BUSINESS SPACES</div>
          <h2>Commercial carpet care<br /><em>for the spaces you work in.</em></h2>
          <p>Carpeted offices and customer-facing spaces have different scheduling and access needs. Explore the commercial carpet cleaning page and share the details of your workplace.</p>
        </div>
        <a className="primaryBtn" href="/services/carpet-cleaning/commercial-carpet-cleaning">Explore Commercial Carpet Cleaning <span>↗</span></a>
      </section>

      <section className="processSection" id="process">
        <div className="processIntro"><div className="eyebrow"><span /> A SIMPLE WAY TO GET STARTED</div><h2>A clear process.<br /><em>From enquiry to care.</em></h2><p>Share a few details about the area or items that need attention. The right cleaning plan starts with understanding the job.</p></div>
        <div className="processSteps"><article><span>01</span><h3>Tell us what needs care</h3><p>Share which rooms, carpets, rugs, or furniture you’d like help with.</p></article><article><span>02</span><h3>Discuss your service</h3><p>Connect with Iowa Carpet Care to talk through your cleaning needs.</p></article><article><span>03</span><h3>Enjoy your space</h3><p>Look forward to spending time in a home that feels refreshed.</p></article></div>
      </section>

      <section className="gallerySection"><div className="galleryHeading"><div className="eyebrow"><span /> A LITTLE HOME INSPIRATION</div><h2>Make room for<br /><em>the good stuff.</em></h2><p>Well-maintained interiors begin with the right care.</p></div><div className="galleryTrack">{[...gallery,...gallery].map((src,index)=><div className={`galleryTile tile${(index%4)+1}`} key={index}><img src={src} alt={index<4 ? "Welcoming home interior inspiration" : ""} loading="lazy" aria-hidden={index>=4 ? true : undefined}/></div>)}</div></section>

      <section className="contactSection" id="contact"><div><div className="eyebrow"><span /> READY FOR A FRESHER SPACE?</div><h2>Let’s plan the right<br /><em>care for your space.</em></h2><p>Need carpet, upholstery, or area rug cleaning? Get in touch with Iowa Carpet Care to discuss your space and the service you’re looking for.</p></div><a className="lightBtn" href="#services">Explore Services <span>↗</span></a></section>
      <SiteFooter />
    </main>
  );
}