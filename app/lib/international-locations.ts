export type InternationalCity = { name: string; slug: string };
export type InternationalRegion = { name: string; slug: string; cities: InternationalCity[] };
export type InternationalCountry = { name: string; slug: string; flag: string; intro: string; regions: InternationalRegion[] };

export const internationalCountries: InternationalCountry[] = [
  {
    name: "United States", slug: "usa", flag: "🇺🇸",
    intro: "Explore carpet, upholstery, and area rug cleaning information across selected U.S. markets.",
    regions: [
      { name: "Iowa", slug: "iowa", cities: [
        {name:"Des Moines",slug:"des-moines"},{name:"Cedar Rapids",slug:"cedar-rapids"},{name:"Davenport",slug:"davenport"},{name:"Iowa City",slug:"iowa-city"},{name:"Ames",slug:"ames"},{name:"Ankeny",slug:"ankeny"},{name:"West Des Moines",slug:"west-des-moines"},{name:"Waterloo",slug:"waterloo"}
      ]},
      { name: "Illinois", slug: "illinois", cities: [{name:"Chicago",slug:"chicago"},{name:"Aurora",slug:"aurora"},{name:"Naperville",slug:"naperville"}]},
      { name: "Texas", slug: "texas", cities: [{name:"Houston",slug:"houston"},{name:"Dallas",slug:"dallas"},{name:"Austin",slug:"austin"}]},
      { name: "California", slug: "california", cities: [{name:"Los Angeles",slug:"los-angeles"},{name:"San Diego",slug:"san-diego"},{name:"San Francisco",slug:"san-francisco"}]}
    ]
  },
  {
    name: "Canada", slug: "canada", flag: "🇨🇦",
    intro: "Browse selected Canadian provinces and major metropolitan areas for cleaning service enquiries.",
    regions: [
      { name: "Ontario", slug: "ontario", cities: [{name:"Toronto",slug:"toronto"},{name:"Ottawa",slug:"ottawa"},{name:"Mississauga",slug:"mississauga"}]},
      { name: "British Columbia", slug: "british-columbia", cities: [{name:"Vancouver",slug:"vancouver"},{name:"Surrey",slug:"surrey"}]},
      { name: "Alberta", slug: "alberta", cities: [{name:"Calgary",slug:"calgary"},{name:"Edmonton",slug:"edmonton"}]},
      { name: "Quebec", slug: "quebec", cities: [{name:"Montreal",slug:"montreal"}]}
    ]
  },
  {
    name: "Australia", slug: "australia", flag: "🇦🇺",
    intro: "Explore selected Australian states and cities for residential and commercial cleaning enquiries.",
    regions: [
      { name: "New South Wales", slug: "new-south-wales", cities: [{name:"Sydney",slug:"sydney"},{name:"Newcastle",slug:"newcastle"}]},
      { name: "Victoria", slug: "victoria", cities: [{name:"Melbourne",slug:"melbourne"},{name:"Geelong",slug:"geelong"}]},
      { name: "Queensland", slug: "queensland", cities: [{name:"Brisbane",slug:"brisbane"},{name:"Gold Coast",slug:"gold-coast"}]},
      { name: "Western Australia", slug: "western-australia", cities: [{name:"Perth",slug:"perth"}]},
      { name: "South Australia", slug: "south-australia", cities: [{name:"Adelaide",slug:"adelaide"}]}
    ]
  },
  {
    name: "United Arab Emirates", slug: "uae", flag: "🇦🇪",
    intro: "Find key UAE emirates and city areas to discuss carpet, upholstery, and rug cleaning requirements.",
    regions: [
      { name: "Dubai", slug: "dubai", cities: [{name:"Dubai",slug:"dubai-city"}]},
      { name: "Abu Dhabi", slug: "abu-dhabi", cities: [{name:"Abu Dhabi City",slug:"abu-dhabi-city"},{name:"Al Ain",slug:"al-ain"}]},
      { name: "Sharjah", slug: "sharjah", cities: [{name:"Sharjah City",slug:"sharjah-city"}]},
      { name: "Ajman", slug: "ajman", cities: [{name:"Ajman City",slug:"ajman-city"}]},
      { name: "Ras Al Khaimah", slug: "ras-al-khaimah", cities: [{name:"Ras Al Khaimah City",slug:"ras-al-khaimah-city"}]}
    ]
  }
];

export function getCountry(slug: string) {
  return internationalCountries.find(country => country.slug === slug);
}
export function getInternationalLocation(path: string[]) {
  const [countrySlug, regionSlug, citySlug] = path;
  const country = getCountry(countrySlug);
  if (!country) return null;
  if (!regionSlug) return { level: "country" as const, country };
  const region = country.regions.find(item => item.slug === regionSlug);
  if (!region) return null;
  if (!citySlug) return { level: "region" as const, country, region };
  const city = region.cities.find(item => item.slug === citySlug);
  if (!city) return null;
  return { level: "city" as const, country, region, city };
}
export function allInternationalPaths() {
  return internationalCountries.flatMap(country => [
    [country.slug],
    ...country.regions.flatMap(region => [
      [country.slug, region.slug],
      ...region.cities.map(city => [country.slug, region.slug, city.slug])
    ])
  ]);
}
