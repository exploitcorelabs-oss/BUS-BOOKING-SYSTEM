"use client";

import { useEffect,useState } from "react";
import { useParams,useRouter } from "next/navigation";
import Link from "next/link";
import { Header,Footer } from "../../components";

type RouteRecord={id:string;name:string;origin:string;destination:string;referenceUrl?:string};
type Service={id:string;operator:string;busName:string;registration?:string;departureStation:string;arrivalStation:string;departureTime:string;arrivalTime:string;fare:number;seatsAvailable:number;amenities:string[]};
export default function RouteDetails(){
 const {id}=useParams<{id:string}>();
 const router=useRouter();
 const [travelDate,setTravelDate]=useState(()=>new Date(Date.now()+86400000).toISOString().slice(0,10));
 const [dateSelected,setDateSelected]=useState(false);
 const [route,setRoute]=useState<RouteRecord|null>(null);
 const [services,setServices]=useState<Service[]>([]);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{
  Promise.all([fetch("/api/routes").then(r=>r.json()),fetch(`/api/buses?routeId=${encodeURIComponent(id)}`).then(r=>r.json())]).then(([routes,buses])=>{setRoute(routes.find((r:RouteRecord)=>r.id===id)||null);setServices(Array.isArray(buses)?buses:[]);setLoading(false)}).catch(()=>setLoading(false));
 },[id]);
 const viewBuses=(e:React.FormEvent)=>{
  e.preventDefault();
  if(!route||!travelDate)return;
  setDateSelected(true);
  router.push(`/trips?from=${encodeURIComponent(route.origin)}&to=${encodeURIComponent(route.destination)}&date=${travelDate}`);
 };
 return <><Header/><main><section className="page-hero"><div className="container"><Link href="/routes" style={{color:"#75d8ff",fontSize:13}}>← All routes</Link>{route&&<><div className="eyebrow" style={{marginTop:16}}>Route details</div><h1>{route.origin} → {route.destination}</h1><p>{route.name}</p></>}</div></section><section className="content"><div className="container">{loading?<div className="state-card"><h2>Loading route…</h2></div>:!route?<div className="state-card"><h2>Route not found</h2><p>This route is not currently available.</p></div>:<><form className="form-card" style={{marginBottom:30,maxWidth:620}} onSubmit={viewBuses}><h2>Choose travel date</h2><p style={{color:"var(--muted)"}}>Select a date to view available bus services.</p><div className="field" style={{marginTop:18}}><label>Travel date*</label><input type="date" min={new Date().toISOString().slice(0,10)} value={travelDate} onChange={e=>setTravelDate(e.target.value)} required/></div><button className="btn btn-primary">View available buses</button></form>{dateSelected&&<><div className="section-head"><div><h2>Available bus services</h2><p>Live schedules and fares are shown only when configured.</p></div></div>{services.length?services.map(s=><article className="bus-card" key={s.id}><div><span className="badge">{s.operator}</span><h3>{s.busName}{s.registration?` · ${s.registration}`:""}</h3><div className="amenities">{s.amenities.map(a=><span key={a}>{a}</span>)}</div></div><div className="trip-time"><div><strong>{s.departureTime}</strong><small>{s.departureStation}</small></div><div className="trip-line"/><div><strong>{s.arrivalTime}</strong><small>{s.arrivalStation}</small></div></div><div className="bus-price"><strong>TZS {s.fare.toLocaleString("en-US")}</strong><small>{s.seatsAvailable} seats available</small><button className="btn btn-primary" disabled={!s.seatsAvailable}>Select seats</button></div></article>):<div className="state-card"><h2>No buses are currently listed for this route.</h2><p>Please check again later.</p></div>}</>}</>}</div></section></main><Footer/></>;
}
