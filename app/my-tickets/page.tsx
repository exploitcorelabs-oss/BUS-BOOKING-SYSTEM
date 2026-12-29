"use client";
import { useEffect,useState } from "react";
import { Header,Footer } from "../components";
export default function MyTickets(){
 const [tickets,setTickets]=useState<any[]>([]);
 useEffect(()=>setTickets(JSON.parse(localStorage.getItem("safaripass-tickets")||"[]")),[]);
 return <><Header/><main><section className="page-hero"><div className="container"><div className="eyebrow">Your travel wallet</div><h1>My tickets</h1><p>View and print your saved SafariPass bookings.</p></div></section><section className="content"><div className="container">{tickets.length?<div>{tickets.map(t=><article className="bus-card" key={t.ref}><div><span className="badge">Confirmed</span><h3>{t.from} → {t.to}</h3><p>{t.bus.operator} · Seat {t.seats.join(", ")}</p></div><div><strong>{t.date} · {t.bus.departure}</strong><p>Passenger: {t.name}</p></div><div className="bus-price"><strong>{t.ref}</strong><button className="btn btn-primary" onClick={()=>window.print()}>Print ticket</button></div></article>)}</div>:<div className="empty"><h2>No tickets yet</h2><p style={{color:"var(--muted)"}}>Your confirmed journeys will appear here.</p><a href="/trips" className="btn btn-primary" style={{display:"inline-block",marginTop:12}}>Find a trip</a></div>}</div></section></main><Footer/></>
}
