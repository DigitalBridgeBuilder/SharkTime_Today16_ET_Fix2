
import type { NextApiRequest, NextApiResponse } from "next";
export default async function handler(req:NextApiRequest, res:NextApiResponse){
  try{
    const lat = String(req.query.lat ?? "");
    const lon = String(req.query.lon ?? "");
    const wantDaily = String(req.query.daily ?? "") === "1";
    const hourly = "time,temperature_2m,precipitation,precipitation_probability,wind_speed_10m,wind_direction_10m";
    let api = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=${hourly}&timezone=America/New_York&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch`;
    if(wantDaily){
      const daily = "time,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max";
      api += `&daily=${daily}&forecast_days=16`;
    } else {
      api += `&forecast_days=1`;
    }
    const r = await fetch(api);
    const text = await r.text();
    res.setHeader("Access-Control-Allow-Origin","*");
    res.setHeader("Content-Type","application/json");
    res.status(200).send(text);
  }catch(e:any){
    res.setHeader("Access-Control-Allow-Origin","*");
    res.status(200).json({error:"Weather fetch failed", detail:String(e)});
  }
}
