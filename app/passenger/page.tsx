"use client";

import { useEffect,useMemo,useState } from "react";
import { useRouter } from "next/navigation";
import { Header,Footer } from "../components";

type Bus={id:number;operator:string;className:string;departure:string;arrival:string;duration:string;price:number;rating:number;amenities:string[];booked:string[]};
type Booking={
 from:string;
 to:string;
 date:string;
 bus:Bus;
 seats:string[];
 boardingPoints:string[];
 droppingPoints:string[];
 total:number;
};
type Passenger={
 seat:string;
 firstName:string;
 lastName:string;
 mobile:string;
 email:string;
 gender:string;
 category:"Adult"|"Child";
 id:string;
 nationality:string;
 boarding:string;
 dropping:string;
};

const COUNTRIES=["Tanzania, United Republic of","Kenya","Uganda","Rwanda","Burundi","Zambia","Malawi","Mozambique","South Africa","Nigeria","Ghana","Ethiopia","Democratic Republic of the Congo","Egypt","United Kingdom","United States","India","China","Other"];
const CHILD_FARE_RATE=0.5;
const money=(n:number)=>`TZS ${n.toLocaleString("en-US")}`;
const fareFor=(bus:Bus,category:"Adult"|"Child")=>Math.round(bus.price*(category==="Child"?CHILD_FARE_RATE:1));

export default function Passenger(){
 const router=useRouter();
 const [booking,setBooking]=useState<Booking|null>(null);
 const [passengers,setPassengers]=useState<Passenger[]>([]);
 const [errors,setErrors]=useState<Record<string,string>>({});
 const [submitting,setSubmitting]=useState(false);
 const [loaded,setLoaded]=useState(false);

 useEffect(()=>{
  try{
   const saved=JSON.parse(sessionStorage.getItem("safaripass-booking")||"null") as Booking|null;
   if(!saved?.bus||!Array.isArray(saved.seats)||!saved.seats.length){
    router.replace("/trips");
    return;
   }
   setBooking(saved);
   setPassengers(saved.seats.map(seat=>({
    seat,firstName:"",lastName:"",mobile:"+255",email:"",gender:"",category:"Adult",
    id:"NIL",nationality:"Tanzania, United Republic of",boarding:"",dropping:""
   })));
  }catch{
   router.replace("/trips");
  }finally{
   setLoaded(true);
  }
 },[router]);

 const total=useMemo(()=>booking?passengers.reduce((sum,p)=>sum+fareFor(booking.bus,p.category),0):0,[booking,passengers]);
 const update=(index:number,key:keyof Passenger,value:string)=>{
  setPassengers(current=>current.map((p,i)=>i===index?{...p,[key]:value}:p));
  setErrors(current=>({...current,[`${index}.${key}`]: ""}));
 };
 const validate=()=>{
  const nextErrors:Record<string,string>={};
  passengers.forEach((p,index)=>{
   if(!p.firstName.trim())nextErrors[`${index}.firstName`]="First name is required.";
   if(!p.lastName.trim())nextErrors[`${index}.lastName`]="Last name is required.";
   if(!/^\+255\d{9}$/.test(p.mobile))nextErrors[`${index}.mobile`]="Enter +255 followed by exactly 9 digits.";
   if(p.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email))nextErrors[`${index}.email`]="Enter a valid email address.";
   if(!p.gender)nextErrors[`${index}.gender`]="Select a gender.";
   if(!p.category)nextErrors[`${index}.category`]="Select an age category.";
   if(!p.nationality)nextErrors[`${index}.nationality`]="Select a nationality.";
   if(!p.boarding)nextErrors[`${index}.boarding`]="Select a boarding point.";
   if(!p.dropping)nextErrors[`${index}.dropping`]="Select a dropping point.";
  });
  setErrors(nextErrors);
  return Object.keys(nextErrors).length===0;
 };
 const submit=(e:React.FormEvent)=>{
  e.preventDefault();
  if(!booking||!validate())return;
  setSubmitting(true);
  const nextBooking={...booking,passengers,total};
  sessionStorage.setItem("safaripass-booking",JSON.stringify(nextBooking));
  sessionStorage.setItem("pendingBooking",JSON.stringify(nextBooking));
  router.push("/payment");
 };

 if(!loaded)return <><Header/><main><section className="content"><div className="container"><div className="state-card"><h2>Loading passenger details…</h2></div></div></section></main><Footer/></>;
 if(!booking)return null;

 return <><Header/><main>
  <section className="page-hero"><div className="container"><div className="eyebrow">Step 4 of 5</div><h1>Passenger Information</h1><p>Add a separate passenger for each selected seat.</p></div></section>
  <section className="content"><div className="container"><div className="stepper"><span className="done"/><span className="done"/><span className="done"/><span className="done"/><span/></div>
   <div className="passenger-layout"><form className="form-card passenger-form" onSubmit={submit}>
    <h2 style={{marginBottom:6}}>Passenger details</h2>
    <p style={{color:"var(--muted)",marginBottom:20}}>Fields marked * are required.</p>
    {passengers.map((p,index)=><section className="passenger-card" key={p.seat}>
     <div className="passenger-card-head">
      <h3>Passenger - Seat {p.seat} ({p.category})</h3>
      <strong>{money(fareFor(booking.bus,p.category))}</strong>
     </div>
     <div className="form-grid">
      <Field label="First Name*" value={p.firstName} required error={errors[`${index}.firstName`]} onChange={v=>update(index,"firstName",v)} />
      <Field label="Last Name*" value={p.lastName} required error={errors[`${index}.lastName`]} onChange={v=>update(index,"lastName",v)} />
      <Field label="Mobile*" value={p.mobile} required error={errors[`${index}.mobile`]} inputMode="tel" maxLength={13} onChange={v=>update(index,"mobile",v.startsWith("+255")?v.replace(/[^+0-9]/g,""):"+255")} />
      <Field label="Email (Ticket(s) will be sent to this email)" value={p.email} error={errors[`${index}.email`]} type="email" onChange={v=>update(index,"email",v)} />
      <div className="field"><label>Gender*</label><select value={p.gender} required onChange={e=>update(index,"gender",e.target.value)}><option value="">Gender</option><option>Male</option><option>Female</option></select>{errors[`${index}.gender`]&&<div className="error-text">{errors[`${index}.gender`]}</div>}</div>
      <div className="field"><label>Age Category*</label><select value={p.category} required onChange={e=>update(index,"category",e.target.value)}><option>Adult</option><option>Child</option></select></div>
      <Field label="Passenger ID" value={p.id} placeholder="NIL" onChange={v=>update(index,"id",v)} />
      <div className="field"><label>Nationality</label><select value={p.nationality} onChange={e=>update(index,"nationality",e.target.value)}>{COUNTRIES.map(country=><option key={country}>{country}</option>)}</select></div>
      <div className="field"><label>Boarding Point*</label><select value={p.boarding} required onChange={e=>update(index,"boarding",e.target.value)}><option value="">Select Boarding Point</option>{booking.boardingPoints.map(point=><option key={point}>{point}</option>)}</select>{errors[`${index}.boarding`]&&<div className="error-text">{errors[`${index}.boarding`]}</div>}</div>
      <div className="field"><label>Dropping Point*</label><select value={p.dropping} required onChange={e=>update(index,"dropping",e.target.value)}><option value="">Select Dropping Point</option>{booking.droppingPoints.map(point=><option key={point}>{point}</option>)}</select>{errors[`${index}.dropping`]&&<div className="error-text">{errors[`${index}.dropping`]}</div>}</div>
     </div>
    </section>)}
    {Object.values(errors).some(Boolean)&&<div className="inline-error">Please correct the highlighted passenger details before continuing.</div>}
    <div className="booking-actions"><button type="button" className="btn" onClick={()=>router.back()}>← Back</button><button className="btn btn-primary" disabled={submitting}>{submitting?"Saving details…":"Proceed to Payment →"}</button></div>
   </form>
   <aside className="summary-card"><h2>Trip summary</h2>
    <div className="summary-line"><span>Bus</span><strong>{booking.bus.operator} · {booking.bus.className}</strong></div>
    <div className="summary-line"><span>Route</span><strong>{booking.from} → {booking.to}</strong></div>
    <div className="summary-line"><span>Date</span><strong>{booking.date}</strong></div>
    <div className="summary-line"><span>Seats</span><strong>{booking.seats.join(", ")}</strong></div>
    <div className="summary-line"><span>Boarding</span><strong>{Array.from(new Set(passengers.map(p=>p.boarding).filter(Boolean))).join(", ")||"Not selected"}</strong></div>
    <div className="summary-line"><span>Dropping</span><strong>{Array.from(new Set(passengers.map(p=>p.dropping).filter(Boolean))).join(", ")||"Not selected"}</strong></div>
    <div className="summary-line"><span>Passengers</span><strong>{passengers.length}</strong></div>
    <div className="summary-total"><span>Total fare</span><strong>{money(total)}</strong></div>
    <p style={{fontSize:12,color:"var(--muted)",marginTop:16}}>Child fares are calculated at 50% of the selected adult fare.</p>
   </aside></div>
  </div></section>
 </main><Footer/></>;
}

function Field({label,value,onChange,error,hint,type="text",placeholder,inputMode,maxLength,required}:{label:string;value:string;onChange:(v:string)=>void;error?:string;hint?:string;type?:string;placeholder?:string;inputMode?:React.HTMLAttributes<HTMLInputElement>["inputMode"];maxLength?:number;required?:boolean}){return <div className="field"><label>{label}</label><input type={type} value={value} required={required} onChange={e=>onChange(e.target.value)} placeholder={placeholder} inputMode={inputMode} maxLength={maxLength}/>{error?<div className="error-text">{error}</div>:hint?<small style={{color:"var(--muted)"}}>{hint}</small>:null}</div>}
