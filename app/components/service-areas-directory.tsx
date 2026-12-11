"use client";
import { useMemo, useState } from "react";
import Link from "next/link";


function slugifyCity(city:string){return city.toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g,"").replace(/&/g," and ").replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}

export default function ServiceAreasDirectory({cities}:{cities:string[]}) {
 const [query,setQuery]=useState("");
 const filtered=useMemo(()=>cities.filter(city=>city.toLowerCase().includes(query.trim().toLowerCase())),[cities,query]);
 const grouped=useMemo(()=>filtered.reduce<Record<string,string[]>>((groups,city)=>{const letter=city[0]?.toUpperCase()||"#";(groups[letter]??=[]).push(city);return groups;},{}),[filtered]);
 return <main className="serviceAreasPage">
  <section className="serviceAreasHero">
   <div className="eyebrow"><span/> IOWA-WIDE SERVICE AREA</div>
   <h1>Carpet cleaning across <em>Iowa.</em></h1>
   <p>Iowa Carpet Care serves residential and commercial customers throughout Iowa. Explore the city directory below and contact us to discuss carpet, upholstery, and area rug cleaning at your location.</p>
   <div className="serviceAreasActions"><Link className="primaryBtn" href="/#contact">Request a Quote <span>↗</span></Link><a href="tel:+12282279301">Call +1 (228) 227-9301</a></div>
  </section>
  <section className="serviceAreasIntro">
   <div><div className="eyebrow"><span/> FIND YOUR CITY</div><h2>Serving communities<br/><em>throughout the state.</em></h2></div>
   <p>Our service area includes cities across Iowa. Availability and scheduling can depend on the address and service requested, so contact our team to confirm the details for your property.</p>
  </section>
  <section className="cityDirectory">
   <div className="cityDirectoryHeading"><div><div className="eyebrow"><span/> IOWA CITY DIRECTORY</div><h2>Browse cities alphabetically</h2><p>{cities.length ? `Showing ${filtered.length} of ${cities.length} incorporated cities.` : "Browse Iowa communities."}</p></div><label className="citySearch"><span>Search city</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="e.g. Des Moines" /></label></div>
   {cities.length===0&&<p className="cityDirectoryNote">The full city directory is temporarily unavailable. Please call us to confirm service availability anywhere in Iowa.</p>}
   {Object.entries(grouped).map(([letter,names])=><div className="cityLetterGroup" key={letter}><h3>{letter}</h3><div className="cityNameGrid">{names.map(city=><Link href={`/locations/${slugifyCity(city)}`} key={city}>{city}</Link>)}</div></div>)}
   {filtered.length===0&&cities.length>0&&<p className="cityDirectoryNote">No cities match “{query}”. Try another spelling.</p>}
  </section>
  <section className="serviceAreasServices"><div className="eyebrow"><span/> CLEANING SERVICES</div><h2>One state. The cleaning care you need.</h2><div className="serviceAreaServiceLinks"><Link href="/services/carpet-cleaning">Carpet Cleaning ↗</Link><Link href="/services/upholstery-cleaning">Upholstery Cleaning ↗</Link><Link href="/services/area-rug-cleaning">Area Rug Cleaning ↗</Link><Link href="/commercial-cleaning">Commercial Carpet Cleaning ↗</Link></div></section>
 </main>;
}
