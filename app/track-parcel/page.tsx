"use client";

import { useState } from "react";
import { Header,Footer } from "../components";

type ParcelEvent={status:string;timestamp:string;location:string;description?:string};
type Parcel={trackingNumber:string;sender:string;recipient:string;origin:string;destination:string;operator:string;dispatchDate:string;estimatedDeliveryDate:string;status:string;latestLocation:string;instructions?:string;events:ParcelEvent[]};

export default function TrackParcel(){
 const [number,setNumber]=useState("");
 const [parcel,setParcel]=useState<Parcel|null>(null);
 const [state,setState]=useState<"idle"|"loading"|"error">("idle");
 const [error,setError]=useState("");
 const submit=async(e:React.FormEvent)=>{
  e.preventDefault();setError("");setParcel(null);
  if(!number.trim()){setError("Enter a parcel tracking number.");setState("error");return}
  setState("loading");
  try{const r=await fetch(`/api/parcels/${encodeURIComponent(number.trim())}`);const d=await r.json();if(!r.ok)throw new Error(d.error||"No parcel record was found.");setParcel(d);setState("idle")}catch(e){setError(e instanceof Error?e.message:"Unable to track this parcel.");setState("error")}
 };
 return <><Header/><main><section className="page-hero"><div className="container" style={{textAlign:"center",paddingBottom:80}}><div className="eyebrow">Parcel tracking</div><h1>Know where your parcel is</h1><p>Enter the tracking number from your parcel receipt.</p></div></section><section className="content" style={{paddingTop:0}}>
  <form className="tracking-form" onSubmit={submit}><label className="field"><span style={{display:"block",fontSize:12,fontWeight:700,textTransform:"uppercase",letterSpacing:.7,color:"var(--muted)",marginBottom:8}}>Tracking number</span><div className="tracking-row"><input value={number} onChange={e=>setNumber(e.target.value)} placeholder="e.g. PRC-123456789" aria-describedby={error?"tracking-error":undefined}/><button className="btn btn-primary" disabled={state==="loading"}>{state==="loading"?"Searching…":"Track parcel"}</button></div></label>{error&&<div id="tracking-error" className="inline-error" role="alert">{error}</div>}</form>
  {parcel&&<div className="tracking-result"><div className="tracking-result-head"><small style={{color:"var(--muted)"}}>Parcel reference</small><h2>{parcel.trackingNumber}</h2><div style={{marginTop:12}}><span className="badge">{parcel.status}</span></div></div><div className="tracking-grid">
   <div><small>Sender</small><strong>{parcel.sender}</strong></div><div><small>Recipient</small><strong>{parcel.recipient}</strong></div><div><small>Route</small><strong>{parcel.origin} → {parcel.destination}</strong></div><div><small>Operator</small><strong>{parcel.operator}</strong></div><div><small>Dispatch date</small><strong>{parcel.dispatchDate}</strong></div><div><small>Estimated delivery</small><strong>{parcel.estimatedDeliveryDate}</strong></div><div><small>Latest location</small><strong>{parcel.latestLocation}</strong></div><div><small>Delivery instructions</small><strong>{parcel.instructions||"None provided"}</strong></div>
  </div><div className="timeline"><h3 style={{marginBottom:18}}>Tracking timeline</h3>{parcel.events?.length?parcel.events.map((event,i)=><div className="timeline-item" key={`${event.status}-${i}`}><div className="timeline-dot"/><div><strong>{event.status}</strong><span>{event.timestamp} · {event.location}</span>{event.description&&<p>{event.description}</p>}</div></div>):<p style={{color:"var(--muted)"}}>No recorded tracking events are available.</p>}</div></div>}
 </section></main><Footer/></>;
}
