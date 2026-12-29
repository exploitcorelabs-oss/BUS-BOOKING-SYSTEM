"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Header, Footer } from "../components";

type RouteItem = { id:string; name:string; origin:string; destination:string; referenceUrl?:string; popular?:boolean };

export default function RoutesPage() {
  const [routes,setRoutes]=useState<RouteItem[]>([]);
  const [search,setSearch]=useState("");
  const [from,setFrom]=useState("");
  const [to,setTo]=useState("");
  const [sort,setSort]=useState("popular");
  const [state,setState]=useState<"loading"|"ready"|"error">("loading");
  const [error,setError]=useState("");

  useEffect(()=>{
    fetch("/api/routes").then(async r=>{const d=await r.json();if(!r.ok)throw new Error(d.error||"Unable to load routes");setRoutes(Array.isArray(d)?d:d.routes||[]);setState("ready")}).catch(e=>{setError(e.message);setState("error")});
  },[]);

  const filtered=useMemo(()=>{
    const q=search.trim().toLowerCase();
    return routes.filter(r=>(!q||r.origin.toLowerCase().includes(q)||r.destination.toLowerCase().includes(q)||r.name.toLowerCase().includes(q))&&(!from||r.origin===from)&&(!to||r.destination===to)).sort((a,b)=>sort==="popular"?(Number(b.popular)-Number(a.popular)||a.name.localeCompare(b.name)):a.name.localeCompare(b.name));
  },[routes,search,from,to,sort]);
  const origins=Array.from(new Set(routes.map(r=>r.origin))).sort();
  const destinations=Array.from(new Set(routes.map(r=>r.destination))).sort();

  return <><Header/><main>
    <section className="page-hero"><div className="container"><div className="eyebrow">Explore Tanzania</div><h1>Find your route</h1><p>Search verified coach routes and choose the journey that suits you.</p></div></section>
    <section className="content"><div className="container">
      <div className="search-toolbar">
        <div className="field" style={{margin:0}}><label>Search routes</label><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Departure or destination" /></div>
        <div className="field" style={{margin:0}}><label>Departure city</label><select value={from} onChange={e=>setFrom(e.target.value)}><option value="">All departure cities</option>{origins.map(c=><option key={c}>{c}</option>)}</select></div>
        <div className="field" style={{margin:0}}><label>Destination</label><select value={to} onChange={e=>setTo(e.target.value)}><option value="">All destinations</option>{destinations.map(c=><option key={c}>{c}</option>)}</select></div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginBottom:20}}>
        <strong>{state==="ready"?`${filtered.length} routes`:""}</strong>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{border:"1px solid var(--line)",borderRadius:9,padding:"9px 12px",background:"#fff"}}><option value="popular">Popular first</option><option value="alphabetical">Alphabetical</option></select>
      </div>
      {state==="loading"&&<div className="state-card"><h2>Loading routes…</h2><p>Retrieving current routes from the live booking service.</p></div>}
      {state==="error"&&<div className="state-card"><h2>Routes unavailable</h2><p>{error}. Live routes will appear when the booking backend is configured.</p></div>}
      {state==="ready"&&!filtered.length&&<div className="state-card"><h2>No matching routes</h2><p>Try a different departure city or destination.</p></div>}
      {state==="ready"&&filtered.length>0&&(
        <>
          <div className="route-section"><h2>Popular routes</h2><div className="route-list">{filtered.filter(r=>r.popular).map(r=><RouteCard key={r.id} route={r}/>)}</div></div>
          {origins.filter(c=>filtered.some(r=>r.origin===c)).map(city=><div className="route-section" key={city}><h2>Routes from {city}</h2><div className="route-list">{filtered.filter(r=>r.origin===city).map(r=><RouteCard key={r.id} route={r}/>)}</div></div>)}
        </>
      )}
    </div></section>
  </main><Footer/></>;
}

function RouteCard({route}:{route:RouteItem}) {
  const href=`/routes/${encodeURIComponent(route.id)}`;
  return <Link href={href} className="route-link"><div><strong>{route.origin} → {route.destination}</strong><small>{route.name}</small></div><span>Book now →</span></Link>;
}
