"use client";
import{useState}from"react";import{biz,services}from"@/lib/data";
const endpoint=process.env.NEXT_PUBLIC_FORM_ENDPOINT;
export default function ContactForm(){const[status,setStatus]=useState("");const[busy,setBusy]=useState(false);
async function submit(e){e.preventDefault();const form=e.currentTarget,data=new FormData(form);
if(!endpoint){location.href=`mailto:${biz.email}?subject=Event inquiry&body=${encodeURIComponent([...data].map(([k,v])=>`${k}: ${v}`).join("\n"))}`;
return setStatus(`Your inquiry is not sent yet. Press send in your email app, or write to ${biz.email}.`)}
setBusy(true);setStatus("");
try{const r=await fetch(endpoint,{method:"POST",body:data,headers:{Accept:"application/json"}});if(!r.ok)throw 0;form.reset();setStatus("Your inquiry was sent.")}
catch{setStatus(`Your inquiry could not be sent. Try again, or email ${biz.email}.`)}setBusy(false)}
const today=new Date().toISOString().slice(0,10);
const F=[["Full Name","text"],["Email Address","email"],["Phone Number","tel"],["Preferred Event Date","date"],["Estimated Number of Guests","number"],["Event Location","text"]];
return <form onSubmit={submit} className="grid gap-5 text-sm font-semibold sm:grid-cols-2">
{F.map(([l,t])=><label key={l}>{l}<input name={l} type={t} required className="field" min={t==="date"?today:t==="number"?1:undefined} pattern={t==="tel"?"[0-9+() .\\-]{7,}":undefined}/></label>)}
<label>Event Type<select name="Event Type" required defaultValue="" className="field"><option value="" disabled>Choose one</option>{services.map(s=><option key={s.id}>{s.name}</option>)}</select></label>
<label className="sm:col-span-2">Additional Message (optional)<textarea name="Additional Message" rows="5" className="field"/></label>
<div className="sm:col-span-2"><button disabled={busy} className="btn btn-gold">{busy?"Sending…":"Send Event Inquiry"}</button>
<p role="status" className="mt-3 font-normal text-slate2">{status||(endpoint?"":"This opens your email app with your details filled in.")}</p></div></form>}
