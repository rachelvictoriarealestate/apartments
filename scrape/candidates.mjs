// Communities researched for Central / North Loop / Windsor Park / Mueller (Nov 30, 2026, for Barbara-Ann),
// not yet part of the daily refresh. The probe (scrape/probe.mjs) checks each once.
// (The Nov 25 East Riverside candidates were checked and added; see communities.mjs.)
// Some guessed domains are listed twice; the one that loads is kept.
export const CANDIDATES = [
  { id: "atlasnl",     name: "Atlas North Lamar",     area: "North Loop",                 url: "https://atlasnorthlamar.prospectportal.com/" },
  { id: "flora",       name: "Flora",                 area: "North Loop",                 url: "https://www.equityapartments.com/austin/north-loop/flora-apartments" },
  { id: "bridgewp",    name: "Bridge at Windsor Park", area: "Windsor Park",              url: "https://www.rentcafe.com/apartments/tx/austin/windsor-park-tower-lp/default.aspx" },
  { id: "highgrove",   name: "Highgrove",             area: "Windsor Park · Mueller",     url: "https://www.highgroveaustin.com/" },
  { id: "highgrove2",  name: "Highgrove",             area: "Windsor Park · Mueller",     url: "https://www.highgroveatx.com/" },
  { id: "mosaic",      name: "Mosaic at Mueller",     area: "Mueller",                    url: "https://www.mosaicatmueller.com/" },
  { id: "lowell",      name: "Lowell at Mueller",     area: "Windsor Park · Mueller",     url: "https://www.lowellatmueller.com/" },
  { id: "lowell2",     name: "Lowell at Mueller",     area: "Windsor Park · Mueller",     url: "https://www.thelowellatmueller.com/" },
  { id: "cityview",    name: "City View at Mueller",  area: "Windsor Park · Mueller",     url: "https://www.harborgroupmanagement.com/apartments/tx/austin/city-view-at-mueller/floor-plans" },
  { id: "muellerx",    name: "Mueller Crossing",      area: "Mueller · Manor Rd",         url: "https://www.muellercrossing.com/" },
];
