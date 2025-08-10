
export const TZ = "America/New_York";

const pad = (n:number)=>String(n).padStart(2,'0');

export const nowET = () => {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false });
  const parts = Object.fromEntries(fmt.formatToParts(now).map(p=>[p.type,p.value]));
  const y = Number(parts.year), m = Number(parts.month), d = Number(parts.day), H = Number(parts.hour);
  const M = Number(parts.minute), S = Number(parts.second);
  return new Date(`${y}-${pad(m)}-${pad(d)}T${pad(H)}:${pad(M)}:${pad(S)}Z`.replace('Z',''));
};

export const todayKeyET = () => {
  const n = new Date();
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year:'numeric', month:'2-digit', day:'2-digit' });
  const parts = Object.fromEntries(fmt.formatToParts(n).map(p=>[p.type,p.value]));
  return `${parts.year}${parts.month}${parts.day}`; // yyyymmdd
};

export const addDaysKeyET = (d: Date, days:number) => {
  const n = new Date(d.getTime() + days*86400000);
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year:'numeric', month:'2-digit', day:'2-digit' });
  const parts = Object.fromEntries(fmt.formatToParts(n).map(p=>[p.type,p.value]));
  return `${parts.year}${parts.month}${parts.day}`; // yyyymmdd
};

export const dateKeyDashET = (d: Date) => {
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year:'numeric', month:'2-digit', day:'2-digit' });
  const parts = Object.fromEntries(fmt.formatToParts(d).map(p=>[p.type,p.value]));
  return `${parts.year}-${parts.month}-${parts.day}`; // yyyy-mm-dd
};

export const fmtDateET = (d: Date) => new Intl.DateTimeFormat('en-US', { timeZone: TZ }).format(d);
export const fmtTimeET = (d: Date) => new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour:'numeric', minute:'2-digit' }).format(d);

export const degToCompass = (deg:number) => {
  const dirs = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  const i = Math.round((deg%360)/22.5) % 16;
  return dirs[i];
};

export const groupByDateET = (preds: {t:string; type:"H"|"L"}[]) => {
  const by: Record<string,{H:string[];L:string[]}> = {};
  preds.forEach(p=>{
    const d = new Date(p.t);
    const key = dateKeyDashET(d);
    if(!by[key]) by[key]={H:[],L:[]};
    by[key][p.type].push(fmtTimeET(d));
  });
  return by;
};

export const currentHourPrefixET = () => {
  const n = new Date();
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', hour12:false });
  const parts = Object.fromEntries(fmt.formatToParts(n).map(p=>[p.type,p.value]));
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}`; // yyyy-mm-ddTHH
};
