"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter,useSearchParams } from "next/navigation";
import { Header, Footer } from "../components";

type Bus = {id:number;operator:string;className:string;departure:string;arrival:string;duration:string;price:number;rating:number;amenities:string[];booked:string[]};
const BUSES:Bus[]=[
 {id:101,operator:"Kilimanjaro Express",className:"VIP",departure:"06:00",arrival:"15:30",duration:"9h 30m",price:55000,rating:4.9,amenities:["AC","Wi-Fi","USB","Snacks"],booked:["1A","1B","2C","3A","4D","6B","7A","7B"]},
 {id:102,operator:"Tahmeed Coach",className:"VIP",departure:"08:30",arrival:"18:00",duration:"9h 30m",price:60000,rating:4.8,amenities:["AC","Wi-Fi","Recliner","Water"],booked:["1C","2A","2B","5A","5B","8C","8D"]},
 {id:103,operator:"BM Coach",className:"Semi-Luxury",departure:"07:00",arrival:"17:00",duration:"10h",price:42000,rating:4.6,amenities:["AC","USB","Water"],booked:["1D","3C","3D","4A","6A","9A","9B"]},
 {id:104,operator:"Marangu Coach",className:"Semi-Luxury",departure:"09:45",arrival:"19:45",duration:"10h",price:38000,rating:4.5,amenities:["AC","Music","Curtains"],booked:["2D","4B","4C","7C","7D"]},
 {id:105,operator:"Safari Line Classic",className:"Ordinary",departure:"11:00",arrival:"21:30",duration:"10h 30m",price:28000,rating:4.2,amenities:["Spacious","Luggage"],booked:["1A","3B","5C","5D","6C","6D","8A"]}
];
const money=(n:number)=>`TZS ${n.toLocaleString("en-US")}`;

function TripsContent(){
 const params=useSearchParams();
 const router=useRouter();
 const from=params.get("from")||"Arusha",to=params.get("to")||"Dar es Salaam";
 const travelDate=params.get("date")||"";
 const [requestedDate,setRequestedDate]=useState(()=>new Date(Date.now()+86400000).toISOString().slice(0,10));
 const [filter,setFilter]=useState("All");
 const [bus,setBus]=useState<Bus|null>(null);
 const [seats,setSeats]=useState<string[]>([]);
 const [name,setName]=useState("");
 const [phone,setPhone]=useState("");
 const [ticket,setTicket]=useState<any>(null);
 const filtered=useMemo(()=>filter==="All"?BUSES:BUSES.filter(b=>b.className===filter),[filter]);
 const confirm=()=>{
  if(!bus||!name.trim()||!phone.trim()||!seats.length)return;
  const data={ref:`SP-${Math.floor(100000+Math.random()*900000)}`,from,to,date:params.get("date")||new Date().toISOString().slice(0,10),bus,seats,name:name.trim(),total:bus.price*seats.length};
  const old=JSON.parse(localStorage.getItem("safaripass-tickets")||"[]");
  localStorage.setItem("safaripass-tickets",JSON.stringify([data,...old]));
  setTicket(data);setBus(null);setSeats([]);
 };
 const toggle=(id:string)=>setSeats(s=>s.includes(id)?s.filter(x=>x!==id):s.length<6?[...s,id].sort():s);
 const searchDate=(e:React.FormEvent)=>{
  e.preventDefault();
  router.push(`/trips?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${requestedDate}`);
 };
 if(!travelDate){
  return <><Header/><main>
   <section className="page-hero"><div className="container"><div className="eyebrow">Choose your journey</div><h1>Select a travel date</h1><p>Choose a date before viewing available bus services.</p></div></section>
   <section className="content"><div className="container"><form className="form-card" style={{maxWidth:620,margin:"0 auto"}} onSubmit={searchDate}>
    <h2>Travel details</h2><div className="form-grid" style={{marginTop:18}}>
     <div className="field"><label>From</label><input value={from} readOnly/></div>
     <div className="field"><label>To</label><input value={to} readOnly/></div>
     <div className="field" style={{gridColumn:"1/-1"}}><label>Travel date*</label><input type="date" min={new Date().toISOString().slice(0,10)} value={requestedDate} onChange={e=>setRequestedDate(e.target.value)} required/></div>
    </div><button className="btn btn-primary btn-full" type="submit">View available buses</button>
   </form></div></section>
  </main><Footer/></>;
 }
 return <><Header/><main>
  <section className="page-hero"><div className="container"><div className="eyebrow">Available departures</div><h1>{from} → {to}</h1><p>{params.get("date")||"Choose a travel date"} · 5 trusted coach services</p></div></section>
  <section className="content"><div className="container">
   <div className="filters">{["All","VIP","Semi-Luxury","Ordinary"].map(x=><button key={x} className={`filter ${filter===x?"active":""}`} onClick={()=>setFilter(x)}>{x==="All"?"All classes":x}</button>)}</div>
   {filtered.map(b=><article className="bus-card" key={b.id}>
    <div><span className="badge">{b.className}</span><h3>{b.operator}</h3><div className="amenities">{b.amenities.map(a=><span key={a}>{a}</span>)}</div></div>
    <div className="trip-time"><div><strong>{b.departure}</strong><small>{from}</small></div><div className="trip-line" /><div><strong>{b.arrival}</strong><small>{to}</small></div></div>
    <div className="bus-price"><strong>{money(b.price)}</strong><small>{36-b.booked.length} seats left · ★ {b.rating}</small><button className="btn btn-primary" onClick={()=>{setBus(b);setSeats([])}}>Select seats</button></div>
   </article>)}
  </div></section>
 </main><Footer/>
 {bus&&<div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&setBus(null)}><div className="modal">
  <div className="modal-header"><div><h2>{bus.operator}</h2><small>{bus.className} · {from} → {to}</small></div><button className="close" onClick={()=>setBus(null)}>×</button></div>
  <div className="modal-body"><div>
   <div className="amenities" style={{marginBottom:12}}><span style={{background:"#dce8ff",color:"var(--blue)"}}>Selected</span><span>Available</span><span style={{background:"#dce1ea"}}>Booked</span></div>
   <div className="seat-map">{Array.from({length:9},(_,i)=>i+1).map(r=><div className="seat-row" key={r}>{["A","B"].map(c=>{const id=r+c;return <button key={id} disabled={bus.booked.includes(id)} className={`seat ${bus.booked.includes(id)?"booked":seats.includes(id)?"selected":""}`} onClick={()=>toggle(id)}>{id}</button>})}<span/>{["C","D"].map(c=>{const id=r+c;return <button key={id} disabled={bus.booked.includes(id)} className={`seat ${bus.booked.includes(id)?"booked":seats.includes(id)?"selected":""}`} onClick={()=>toggle(id)}>{id}</button>})}</div>)}</div>
  </div><div className="summary"><h3>Booking summary</h3><div className="summary-line"><span>Seats</span><strong>{seats.join(", ")||"None selected"}</strong></div><div className="summary-line"><span>Fare per seat</span><strong>{money(bus.price)}</strong></div><div className="summary-total"><span>Total</span><span style={{color:"var(--blue)"}}>{money(bus.price*seats.length)}</span></div>
   <div className="field" style={{marginTop:18}}><label>Passenger name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" /></div><div className="field"><label>Phone number</label><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+255 7XX XXX XXX" /></div><button className="btn btn-primary btn-full" disabled={!seats.length||!name.trim()||!phone.trim()} onClick={confirm}>Confirm & issue ticket</button>
  </div></div>
 </div></div>}
 {ticket&&<div className="modal-backdrop"><div className="ticket"><div className="ticket-top"><div style={{fontSize:30}}>✓</div><h2>E-ticket confirmed</h2><div className="ticket-ref">REF: {ticket.ref}</div></div><div className="ticket-body"><div style={{display:"flex",justifyContent:"space-between",fontFamily:"Manrope",fontWeight:800}}><span>{ticket.from}</span><span>→</span><span>{ticket.to}</span></div><div className="ticket-grid"><div><small>Passenger</small><strong>{ticket.name}</strong></div><div><small>Operator</small><strong>{ticket.bus.operator}</strong></div><div><small>Date & departure</small><strong>{ticket.date} · {ticket.bus.departure}</strong></div><div><small>Seats</small><strong>{ticket.seats.join(", ")}</strong></div></div><div className="summary-total"><span>Total paid</span><strong>{money(ticket.total)}</strong></div><button className="btn btn-dark btn-full" style={{marginTop:20}} onClick={()=>{setTicket(null);window.print()}}>Print ticket</button><button className="btn btn-full" style={{marginTop:8}} onClick={()=>setTicket(null)}>Done</button></div></div></div>}
 </>;
}
export default function Trips(){return <Suspense fallback={<div>Loading trips…</div>}><TripsContent/></Suspense>}
