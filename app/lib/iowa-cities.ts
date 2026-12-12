export const fallbackIowaCities = ["Des Moines","Cedar Rapids","Davenport","Sioux City","Iowa City","Ankeny","West Des Moines","Ames","Waterloo","Council Bluffs","Dubuque","Urbandale","Marion","Bettendorf","Cedar Falls","Waukee","Mason City","Marshalltown","Johnston","Coralville"];

export async function getIowaCities(): Promise<string[]> {
  return fallbackIowaCities;
}

export function slugifyCity(city: string): string {
  return city.toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").replace(/&/g, " and ").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
