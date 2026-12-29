"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header,Footer } from "../components";

export default function Passenger(){
 const router=useRouter();
 const [form,setForm]=useState({firstName:"",lastName:"",mobile:"+255",email:"",gender:"",category:"Adult",id:"",nationality:"Tanzania, United Republic of",boarding:"",dropping:""});
 const [errors,setErrors]=useState<Record<string,string>>({});
 const [submitting,setSubmitting]=useState(false);
 const update=(k:string,v:string)=>{setForm(s=>({...s,[k]:v}));setErrors(s=>({...s,[k]:""}))};
 const validate=()=>{
  const e:Record<string,string>={};
  if(!form.firstName.trim())e.firstName="First name is required.";
  if(!form.lastName.trim())e.lastName="Last name is required.";
  if(!/^(\+255|255|0)([67]\d{8})$/.test(form.mobile.replace(/\s/g,"")))e.mobile="Enter a valid Tanzanian mobile number.";
  if(form.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))e.email="Enter a valid email address.";
  if(!form.gender)e.gender="Select a gender.";
  if(!form.boarding)e.boarding="Select a boarding point.";
  if(!form.dropping)e.dropping="Select a dropping point.";
  setErrors(e);return !Object.keys(e).length;
 };
 const submit=async(e:React.FormEvent)=>{e.preventDefault();if(!validate())return;setSubmitting(true);try{const r=await fetch("/api/bookings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});const d=await r.json();if(!r.ok)throw new Error(d.error||"Unable to create booking.");sessionStorage.setItem("pendingBooking",JSON.stringify(d));router.push("/payment")}catch(e){setErrors({submit:e instanceof Error?e.message:"Unable to continue."})}finally{setSubmitting(false)}};
 return <><Header/><main><section className="page-hero"><div className="container"><div className="eyebrow">Step 4 of 5</div><h1>Passenger Information</h1><p>Fill in your details to complete the booking.</p></div></section><section className="content"><div className="container"><div className="stepper"><span className="done"/><span className="done"/><span className="done"/><span className="done"/><span/></div><div className="passenger-layout"><form className="form-card" onSubmit={submit}>
  <h2 style={{marginBottom:18}}>Passenger details</h2><div className="form-grid">
   <Field label="First name*" value={form.firstName} error={errors.firstName} onChange={v=>update("firstName",v)} />
   <Field label="Last name*" value={form.lastName} error={errors.lastName} onChange={v=>update("lastName",v)} />
   <Field label="Mobile number*" value={form.mobile} error={errors.mobile} onChange={v=>update("mobile",v)} placeholder="+255..." />
   <Field label="Email address" value={form.email} error={errors.email} onChange={v=>update("email",v)} type="email" hint="Your ticket will be sent to this email." />
   <div className="field"><label>Gender*</label><select value={form.gender} onChange={e=>update("gender",e.target.value)}><option value="">Select gender</option><option>Female</option><option>Male</option><option>Other</option></select>{errors.gender&&<div className="error-text">{errors.gender}</div>}</div>
   <div className="field"><label>Age category*</label><select value={form.category} onChange={e=>update("category",e.target.value)}><option>Adult</option><option>Child</option></select></div>
   <Field label="Passenger ID" value={form.id} onChange={v=>update("id",v)} hint="Enter NIL if not required." />
   <Field label="Nationality" value={form.nationality} onChange={v=>update("nationality",v)} />
   <div className="field"><label>Boarding point*</label><select value={form.boarding} onChange={e=>update("boarding",e.target.value)}><option value="">Select boarding point</option><option>Dar es Salaam Terminal</option><option>Arusha Terminal</option></select>{errors.boarding&&<div className="error-text">{errors.boarding}</div>}</div>
   <div className="field"><label>Dropping point*</label><select value={form.dropping} onChange={e=>update("dropping",e.target.value)}><option value="">Select dropping point</option><option>Arusha Terminal</option><option>Dar es Salaam Terminal</option></select>{errors.dropping&&<div className="error-text">{errors.dropping}</div>}</div>
  </div>{errors.submit&&<div className="inline-error">{errors.submit}</div>}<div className="booking-actions"><button type="button" className="btn" onClick={()=>router.back()}>← Back</button><button className="btn btn-primary" disabled={submitting}>{submitting?"Creating booking…":"Continue to payment →"}</button></div>
 </form><aside className="summary-card"><h2>Booking summary</h2><div className="summary-line"><span>Passengers</span><strong>1</strong></div><div className="summary-line"><span>Selected seats</span><strong>Awaiting seat selection</strong></div><div className="summary-line"><span>Passenger category</span><strong>{form.category}</strong></div><div className="summary-line"><span>Ticket price</span><strong>From live booking</strong></div><div className="summary-total"><span>Payable total</span><strong>Calculated at booking</strong></div><p style={{fontSize:12,color:"var(--muted)",marginTop:16}}>Final fare, fees and discounts are confirmed by the live booking service.</p></aside></div></div></section></main><Footer/></>;
}
function Field({label,value,onChange,error,hint,type="text",placeholder}:{label:string;value:string;onChange:(v:string)=>void;error?:string;hint?:string;type?:string;placeholder?:string}){return <div className="field"><label>{label}</label><input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/>{error?<div className="error-text">{error}</div>:hint?<small style={{color:"var(--muted)"}}>{hint}</small>:null}</div>}
