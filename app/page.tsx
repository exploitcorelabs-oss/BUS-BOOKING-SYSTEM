"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header, Footer } from "./components";

const CITIES = ["Arusha","Dar es Salaam","Moshi","Dodoma","Mwanza","Mbeya","Zanzibar"];

export default function Home() {
  const router = useRouter();
  const [from,setFrom] = useState("Arusha");
  const [to,setTo] = useState("Dar es Salaam");
  const [date,setDate] = useState(() => new Date(Date.now()+86400000).toISOString().slice(0,10));
  const search = (e: React.FormEvent) => {
    e.preventDefault();
    if (from === to) return;
    router.push(`/trips?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`);
  };
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">Travel Tanzania with confidence</div>
              <h1>Every great journey starts with <em>one booking.</em></h1>
              <p>Compare trusted coach operators, choose your perfect seat and receive an instant digital ticket. No queues. No uncertainty.</p>
              <div className="trust-row"><span><i>✓</i> Verified operators</span><span><i>✓</i> Secure booking</span><span><i>✓</i> Instant e-ticket</span></div>
            </div>
            <form className="search-card" onSubmit={search}>
              <h2>Where are you going?</h2>
              <div className="field"><label>From</label><select value={from} onChange={e=>setFrom(e.target.value)}>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
              <button type="button" className="swap" onClick={()=>{setFrom(to);setTo(from)}} style={{height:36,marginBottom:13}}>⇅ Swap destinations</button>
              <div className="field"><label>To</label><select value={to} onChange={e=>setTo(e.target.value)}>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
              <div className="field"><label>Travel date</label><input type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e=>setDate(e.target.value)} required /></div>
              <button className="btn btn-primary btn-full" type="submit">Search buses →</button>
            </form>
          </div>
        </section>
        <section className="section"><div className="container">
          <div className="section-head"><div><h2>Popular routes</h2><p>Frequent departures on the journeys travelers love.</p></div><a href="/trips" style={{color:"var(--blue)",fontWeight:700}}>View all routes →</a></div>
          <div className="route-grid">
            {[["Arusha","Dar es Salaam","TZS 55,000"],["Moshi","Dar es Salaam","TZS 52,000"],["Dodoma","Dar es Salaam","TZS 35,000"]].map(r=><a href="/trips" className="route-card" key={r[0]}><div><strong>{r[0]} → {r[1]}</strong><small>Daily departures</small></div><div className="route-price">{r[2]}<span>from</span></div></a>)}
          </div>
        </div></section>
        <section className="section section-soft"><div className="container">
          <div className="section-head"><div><h2>A better way to travel</h2><p>Everything you need for a smooth journey, all in one place.</p></div></div>
          <div className="feature-grid">
            {[["🔍","Compare with confidence","View schedules, coach classes, amenities and live availability before you choose."],["💺","Pick your seat","Choose the exact seat you want on an interactive coach layout."],["🎫","Travel paperless","Receive your digital ticket instantly and show it at boarding."]].map(f=><div className="feature-card" key={f[0]}><div className="feature-icon">{f[0]}</div><h3>{f[1]}</h3><p>{f[2]}</p></div>)}
          </div>
        </div></section>
        <section className="stats"><div className="container stats-grid"><div><strong>25+</strong><span>Trusted operators</span></div><div><strong>120+</strong><span>Daily departures</span></div><div><strong>18</strong><span>Tanzania cities</span></div><div><strong>98%</strong><span>On-time departures</span></div></div></section>
      </main>
      <Footer />
    </>
  );
}
