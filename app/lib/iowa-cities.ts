export const fallbackIowaCities = ["Ackley","Ackworth","Adair","Adel","Afton","Agency","Ainsworth","Akron","Albert City","Albia","Albion","Alburnett","Alexander","Algona","Alleman","Allerton","Allison","Alta","Alta Vista","Alton","Altoona","Alvord","Ames","Anamosa","Ankeny","Anthon","Aplington","Arcadia","Asbury","Ashton","Atkins","Atlantic","Audubon","Aurelia","Avoca","Bettendorf","Boone","Burlington","Carroll","Cedar Falls","Cedar Rapids","Clinton","Clive","Coralville","Council Bluffs","Davenport","Des Moines","Dubuque","Fort Dodge","Iowa City","Marion","Mason City","Waterloo","West Des Moines"];

function slugifyCity(city:string){return city.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
function cleanText(value:unknown){return String(value??"").replace(/<[^>]*>/g," ").replace(/&amp;/gi,"&").replace(/&nbsp;/gi," ").replace(/&#0*39;|&apos;/gi,"'").replace(/&#0*8217;|&rsquo;/gi,"’").replace(/\s+/g," ").trim();}

function parseRows(data:unknown):string[]{
 const records:Record<string,unknown>[]=[];
 const visit=(value:unknown)=>{
  if(Array.isArray(value)){value.forEach(visit);return;}
  if(!value||typeof value!=="object") return;
  const record=value as Record<string,unknown>;
  const entries=Object.entries(record);
  if(entries.some(([key,item])=>typeof item==="string"&&/name/i.test(key)&&!/(type|class|status)/i.test(key))){records.push(record);return;}
  Object.values(record).forEach(visit);
 };
 visit(data);
 const cities:string[]=[];
 for(const record of records){
  const entries=Object.entries(record);
  const nameEntry=entries.find(([key,value])=>typeof value==="string"&&/name/i.test(key)&&!/(type|class|status)/i.test(key));
  if(!nameEntry) continue;
  const name=cleanText(nameEntry[1]);
  const type=String(entries.filter(([key])=>/(place.?type|feature.?type|class|status|incorporat)/i.test(key)).map(([,value])=>value).join(" "));
  if(!name||/census designated|\\bcdp\\b/i.test(type)) continue;
  cities.push(name);
 }
 return [...new Set(cities)].sort((a,b)=>a.localeCompare(b));
}

export async function getIowaCities():Promise<string[]>{
 try{
  const response=await fetch("https://idh-be.iowa.gov/api/v1/datasets/1186/rows.json",{next:{revalidate:86400}});
  if(response.ok){
   const parsed=parseRows(await response.json());
   if(parsed.length>500) return parsed;
  }
 }catch{}
 try{
  const response=await fetch("https://www.iowapwsb.org/cities/",{next:{revalidate:86400}});
  if(response.ok){
   const html=await response.text();
   const rows=[...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
   const parsed=rows.map(match=>[...match[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(cell=>cleanText(cell[1]))).filter(cells=>cells.length>=4&&/^yes$/i.test(cells[cells.length-1])).map(cells=>cells[0]).filter(city=>city.length>1&&/^[A-Za-z]/.test(city));
   const unique=[...new Set(parsed)].sort((a,b)=>a.localeCompare(b));
   if(unique.length>500) return unique;
  }
 }catch{}
 try{
  const response=await fetch("https://iowaleague.org/cities-in-iowa/",{next:{revalidate:86400}});
  if(response.ok){
   const html=await response.text();
   const rows=[...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
   const parsed=rows.map(match=>{
    const cell=match[1].match(/<td\b[^>]*>([\s\S]*?)<\/td>/i);
    return cell?cleanText(cell[1]):"";
   }).filter(city=>city.length>1&&/^[A-Za-z]/.test(city));
   const unique=[...new Set(parsed)].sort((a,b)=>a.localeCompare(b));
   if(unique.length>500) return unique;
  }
 }catch{}
 return fallbackIowaCities;
}
export {slugifyCity};
