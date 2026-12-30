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
  const [searching,setSearching] = useState(false);
  const [searchError,setSearchError] = useState("");
  const search = (e: React.FormEvent) => {
    e.preventDefault();
    if (from === to) {
      setSearchError("Choose two different destinations.");
      return;
    }
    setSearchError("");
    setSearching(true);
    window.setTimeout(()=>{
      router.push(`/trips?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`);
    },350);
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
            <form className="search-card" onSubmit={search} aria-busy={searching}>
              <h2>Where are you going?</h2>
              <div className="field"><label>From</label><select value={from} disabled={searching} onChange={e=>{setFrom(e.target.value);setSearchError("")}}>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
              <button type="button" className="swap" disabled={searching} onClick={()=>{setFrom(to);setTo(from);setSearchError("")}} style={{height:36,marginBottom:13}}>⇅ Swap destinations</button>
              <div className="field"><label>To</label><select value={to} disabled={searching} onChange={e=>{setTo(e.target.value);setSearchError("")}}>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
              <div className="field"><label>Travel date</label><input type="date" min={new Date().toISOString().slice(0,10)} value={date} disabled={searching} onChange={e=>setDate(e.target.value)} required /></div>
              {searchError&&<div className="search-error" role="alert">{searchError}</div>}
              <button className="btn btn-primary btn-full" type="submit" disabled={searching}>
                {searching?<><span className="button-spinner" aria-hidden="true"/>Finding available buses…</>:<>Search buses →</>}
              </button>
              {searching&&<div className="search-feedback" role="status" aria-live="polite">
                <div><span className="feedback-dot active"/>Search schedules</div>
                <div><span className="feedback-dot"/>Choose your seat</div>
                <div><span className="feedback-dot"/>Passenger details</div>
              </div>}
            </form>
          </div>
        </section>
        <section className="section"><div className="container">
          <div className="section-head"><div><h2>Popular routes</h2><p>Frequent departures on the journeys travelers love.</p></div><a href="/routes" style={{color:"var(--blue)",fontWeight:700}}>View all routes →</a></div>
          <div className="route-grid">
            {[["Arusha","Dar es Salaam"],["Moshi","Dar es Salaam"],["Dodoma","Dar es Salaam"]].map(r=><a href={`/trips?from=${encodeURIComponent(r[0])}&to=${encodeURIComponent(r[1])}&date=${date}`} className="route-card" key={r[0]}><div><strong>{r[0]} → {r[1]}</strong><small>View available buses</small></div><div className="route-price">Explore<span>route</span></div></a>)}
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
