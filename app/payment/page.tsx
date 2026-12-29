"use client";

import { useEffect,useMemo,useState } from "react";
import { useRouter } from "next/navigation";
import { Header,Footer } from "../components";

type PaymentBooking={
 from:string;
 to:string;
 date:string;
 bus:{operator:string;className:string;departure:string};
 seats:string[];
 passengers:{seat:string;firstName:string;lastName:string;category:"Adult"|"Child"}[];
 total:number;
};
const money=(n:number)=>`TZS ${n.toLocaleString("en-US")}`;

export default function Payment(){
 const router=useRouter();
 const [booking,setBooking]=useState<PaymentBooking|null>(null);
 const [method,setMethod]=useState("Mobile Money");
 useEffect(()=>{
  const saved=JSON.parse(sessionStorage.getItem("pendingBooking")||"null") as PaymentBooking|null;
  if(!saved)router.replace("/trips");
  else setBooking(saved);
 },[router]);
 const passengerNames=useMemo(()=>booking?.passengers.map(p=>`${p.firstName} ${p.lastName}`.trim()).join(", ")||"",[booking]);
 if(!booking)return <><Header/><main><section className="content"><div className="container"><div className="state-card"><h2>Loading payment…</h2></div></div></section></main><Footer/></>;
 return <><Header/><main>
  <section className="page-hero"><div className="container"><div className="eyebrow">Step 5 of 5</div><h1>Payment</h1><p>Review your booking and choose a payment method.</p></div></section>
  <section className="content"><div className="container"><div className="passenger-layout">
   <form className="form-card" onSubmit={e=>{e.preventDefault();alert("Payment provider integration is required before charging customers.");}}>
    <h2 style={{marginBottom:18}}>Payment method</h2>
    <div className="field"><label>Choose payment method</label><select value={method} onChange={e=>setMethod(e.target.value)}><option>Mobile Money</option><option>Card</option></select></div>
    <div className="inline-error" style={{marginTop:18}}>Payment cannot be completed until a payment provider is configured.</div>
    <div className="booking-actions"><button type="button" className="btn" onClick={()=>router.back()}>← Back</button><button className="btn btn-primary" type="submit">Continue with {method}</button></div>
   </form>
   <aside className="summary-card"><h2>Booking summary</h2>
    <div className="summary-line"><span>Bus</span><strong>{booking.bus.operator}</strong></div>
    <div className="summary-line"><span>Route</span><strong>{booking.from} → {booking.to}</strong></div>
    <div className="summary-line"><span>Date</span><strong>{booking.date}</strong></div>
    <div className="summary-line"><span>Seats</span><strong>{booking.seats.join(", ")}</strong></div>
    <div className="summary-line"><span>Passengers</span><strong>{passengerNames}</strong></div>
    <div className="summary-total"><span>Total</span><strong>{money(booking.total)}</strong></div>
   </aside>
  </div></div></section>
 </main><Footer/></>;
}
