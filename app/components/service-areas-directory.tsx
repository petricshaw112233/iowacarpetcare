"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { serviceData } from "../services-data";

function slugifyCity(city:string){return city.toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g,"").replace(/&/g," and ").replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}

export default function ServiceAreasDirectory({cities}:{cities:string[]}) {
 const [query,setQuery]=useState("");
 const filtered=useMemo(()=>cities.filter(city=>city.toLowerCase().includes(query.trim().toLowerCase())),[cities,query]);
 const featured=cities.slice(0,4);
 const services=serviceData;
 return <main className="serviceAreasPage">
  <section className="stateLocationHero">
   <div className="stateLocationHeroCopy">
    <div className="eyebrow"><span/> IOWA SERVICE COVERAGE</div>
    <p className="stateBreadcrumb"><Link href="/">Home</Link> / Service Areas / Iowa</p>
    <h1>Professional carpet care<br/><em>across Iowa.</em></h1>
    <p>Iowa Carpet Care provides carpet, upholstery, and area rug cleaning for residential and commercial properties across 20 major Iowa communities. Choose your city to explore local service information and available cleaning options.</p>
    <div className="serviceAreasActions"><Link className="primaryBtn" href="/#contact">Request a Service Quote <span>↗</span></Link><a href="tel:+12282279301">Speak with our team · +1 (228) 227-9301</a></div>
   </div>
   <div className="stateLocationVisual">
    <div className="stateVisualLabel"><span>IOWA</span><strong>20</strong><small>MAJOR COMMUNITIES</small></div>
    <div className="stateVisualLines"><i/><i/><i/><i/><i/></div>
    <div className="stateVisualCaption">LOCAL SERVICE INFORMATION<br/><b>Find your city below</b></div>
   </div>
  </section>
  <section className="stateLocationIntro">
   <div><div className="eyebrow"><span/> FIND LOCAL SERVICE INFORMATION</div><h2>Choose your city.<br/><em>Explore your options.</em></h2></div>
   <p>Every property has different cleaning requirements. Select a city to review service categories, learn what to consider before booking, and contact Iowa Carpet Care to confirm availability for your address and requested service.</p>
  </section>
  <section className="stateCityDirectory" id="cities">
   <div className="stateSectionHead"><div><div className="eyebrow"><span/> IOWA CITIES WE SERVE</div><h2>Explore our service areas</h2><p>Browse the 20 major Iowa cities in our service-area directory.</p></div><label className="stateCitySearch"><span>FIND YOUR CITY</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search city name..." aria-label="Search Iowa cities"/></label></div>
   <div className="stateCityGrid">{filtered.map((city,index)=><Link className="stateCityCard" href={`/locations/${slugifyCity(city)}`} key={city}><span className="stateCityNumber">{String(cities.indexOf(city)+1).padStart(2,"0")}</span><span className="stateCityCardText"><strong>{city}</strong><small>IOWA · CLEANING SERVICES</small></span><b>↗</b></Link>)}</div>
   {filtered.length===0&&<p className="stateNoResults">No city matches “{query}”. Try another city name.</p>}
  </section>
  <section className="stateServiceOverview">
   <div className="stateSectionHead"><div><div className="eyebrow"><span/> CLEANING SERVICES</div><h2>One service directory.<br/><em>Multiple ways to care for your space.</em></h2><p>Explore our core service categories and their dedicated cleaning options.</p></div></div>
   <div className="stateServiceGrid">{services.map((service,index)=><article className="stateServiceCard" key={service.slug}><span className="stateServiceIndex">0{index+1}</span><div><h3>{service.title}</h3><p>{service.description}</p><Link href={`/services/${service.slug}`}>Explore service <b>↗</b></Link></div></article>)}</div>
  </section>
  <section className="stateCoverageBand"><div><div className="eyebrow"><span/> RESIDENTIAL &amp; COMMERCIAL</div><h2>Cleaning care for the spaces<br/><em>you live and work in.</em></h2><p>From household carpets and upholstered furniture to office flooring and customer-facing spaces, tell us about your property and the surfaces that need attention. We’ll discuss the service scope and confirm availability for your location.</p></div><Link className="primaryBtn" href="/#contact">Discuss Your Project <span>↗</span></Link></section>
  <section className="stateLocationFaq"><div className="eyebrow"><span/> SERVICE AREA QUESTIONS</div><h2>Before you book</h2><details><summary>Which Iowa cities are included in the service-area directory?</summary><p>The directory currently features 20 major Iowa communities. Choose your city above to view its location page.</p></details><details><summary>Are all cleaning services available in every city?</summary><p>Our directory lists service options by city. Actual availability depends on your address, requested service, and scheduling. Contact us to confirm before booking.</p></details><details><summary>Can I request multiple cleaning services?</summary><p>Yes. Include all the carpets, rugs, furniture, and areas you want to discuss when you contact our team.</p></details></section>
 </main>;
}
