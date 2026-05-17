"use client";
import { useState, useEffect, useRef, useCallback } from "react";

/* ─── FONTS ──────────────────────────────────────────────── */
function useFonts() {
  useEffect(() => {
    if (document.getElementById("aj-fonts")) return;
    const l = document.createElement("link");
    l.id = "aj-fonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Fraunces:opsz,ital,wght@9..144,0,300;9..144,0,700;9..144,0,900;9..144,1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(l);
  }, []);
}

/* ─── RESPONSIVE ─────────────────────────────────────────── */
function useResponsive() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return { isMobile: w < 768, isTablet: w >= 768 && w < 1024, isDesktop: w >= 1024, w };
}

/* ─── LOCAL STORAGE HELPER ───────────────────────────────── */
function usePersisted(key, initial) {
  const [val, setVal] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : initial;
    } catch { return initial; }
  });
  const set = useCallback((v) => {
    setVal(prev => {
      const next = typeof v === "function" ? v(prev) : v;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);
  return [val, set];
}

/* ─── DESIGN TOKENS ──────────────────────────────────────── */
const C = {
  bg:"#FAFAF7", text:"#0F0E0C", muted:"#7C7870",
  accent:"#C9530A", accentH:"#A8430A", accentBg:"#FBE8DF",
  border:"#E8E4DB", card:"#FFFFFF", cardAlt:"#F4F1EA",
  dark:"#111110", darkCard:"#1C1B19", darkText:"#F0EDE4",
  success:"#1B7A42", successBg:"#E6F4EC",
  error:"#B91C1C", errorBg:"#FEE2E2",
  warn:"#92400E", warnBg:"#FEF3C7",
};
const fd = "'Fraunces', Georgia, serif";
const fb = "'Plus Jakarta Sans', system-ui, sans-serif";

/* ─── BEEHIIV FORM ID ────────────────────────────────────── */
const BEEHIIV_FORM_ID = "408059dd-0a5a-48ff-a46a-b2713149be34";

/* ─── INITIAL DATA ───────────────────────────────────────── */
const POSTS_INIT = [
  { id:1, title:"How I Went from 0 to 5,000 Subscribers in 90 Days", excerpt:"The exact system I used to grow my email list from nothing — no paid ads, no prior audience.", category:"Growth", tags:["email","growth"], date:"Apr 10, 2025", readTime:"8 min", featured:true, published:true, img:"https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80", content:"Growing an email list from zero felt impossible until I stopped trying to go viral and started building systems.\n\nThe breakthrough came when I created one hyper-specific lead magnet: a 5-day email course. Instead of generic advice, it gave people an exact daily action plan.\n\nBy day 90: 5,247 subscribers. 38% average open rate. The key insight: specificity beats breadth every time." },
  { id:2, title:"The Beginner's Guide to Selling Digital Products", excerpt:"You don't need a huge audience or technical skills. Here's how to create and sell your first digital product.", category:"Monetization", tags:["products","income"], date:"Apr 3, 2025", readTime:"12 min", featured:true, published:true, img:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", content:"Digital products are the fastest path to passive income. No inventory. No shipping. No cap on sales.\n\nMy first product was a $27 PDF guide. It took one afternoon to write. I made $1,400 in the first month.\n\nStart with the most painful problem your audience faces, then create the simplest possible solution." },
  { id:3, title:"Why Your Personal Brand Is Your Most Valuable Asset", excerpt:"In a world of AI and automation, the one thing that can't be replicated is you.", category:"Branding", tags:["branding"], date:"Mar 28, 2025", readTime:"6 min", featured:false, published:true, img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80", content:"Your personal brand is the story people tell about you when you're not in the room.\n\nTrust is the scarcest currency online. People buy from people they trust.\n\nStart small. One platform. One message. One audience. Dominate that, then expand." },
];

const PRODS_INIT = [
  { id:1, title:"The Email List Blueprint", type:"Course", price:"97", currency:"USD", tagline:"Build your first 1,000 subscribers in 30 days", desc:"A complete step-by-step system for growing a highly engaged email list from zero.", features:["6 HD video modules","Email templates & swipe file","Lead magnet creation guide","Automation setup walkthrough","Private community access","Lifetime updates"], img:"https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80", popular:true, active:true, payType:"crypto", wallet:"0x742d35Cc6634C0532925a3b844Bc454e4438f44e", externalLink:"" },
  { id:2, title:"Digital Product Starter Kit", type:"Template Pack", price:"37", currency:"USD", tagline:"Everything you need to launch your first digital product", desc:"Sales page templates, email sequences, product delivery system, and pricing calculator.", features:["3 sales page templates","5-email launch sequence","Product pricing calculator","Notion delivery dashboard","Canva product mockups","30-day launch plan"], img:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", popular:false, active:true, payType:"external", wallet:"", externalLink:"https://gumroad.com" },
  { id:3, title:"Personal Brand Masterclass", type:"Course", price:"197", currency:"USD", tagline:"Build an unforgettable online presence in 8 weeks", desc:"The complete framework for building a personal brand that attracts opportunities, clients, and income.", features:["8 video modules (4+ hours)","Brand identity workbook","Content calendar templates","Platform guides","Live monthly Q&A calls","Certificate of completion"], img:"https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80", popular:true, active:true, payType:"crypto", wallet:"0x742d35Cc6634C0532925a3b844Bc454e4438f44e", externalLink:"" },
];

const PODS_INIT = [
  { id:1, title:"How I Built My First Online Business from Kampala", ep:1, season:1, desc:"My origin story — the failures, the breakthroughs, and the exact moment things clicked. If you're starting from zero, this episode is for you.", audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", cover:"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&q=80", duration:"42:15", date:"Apr 15, 2025", published:true, tags:["story","beginners"] },
  { id:2, title:"The Email List Strategy Nobody Talks About", ep:2, season:1, desc:"I break down the exact lead magnet and welcome sequence that took me from 0 to 5,000 subscribers in 90 days.", audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", cover:"https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80", duration:"38:47", date:"Apr 8, 2025", published:true, tags:["email","growth"] },
  { id:3, title:"Your First $1,000 Online: The Exact Playbook", ep:3, season:1, desc:"Step by step: how to identify a profitable idea, build a simple product, and make your first sale.", audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", cover:"https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&q=80", duration:"51:22", date:"Apr 1, 2025", published:true, tags:["money","products"] },
];

const RES_INIT = [
  { id:1, cat:"📧 Email Marketing", items:[
    { id:101, name:"Beehiiv", desc:"Build, send and monetize your newsletter — what I use", affiliateLink:"https://beehiiv.com", badge:"Recommended" },
    { id:102, name:"ConvertKit", desc:"Best for creators, free up to 1,000 subscribers", affiliateLink:"https://convertkit.com", badge:"Affiliate" },
    { id:103, name:"Resend", desc:"Developer-friendly email API", affiliateLink:"https://resend.com", badge:"" },
  ]},
  { id:2, cat:"💰 Digital Products", items:[
    { id:201, name:"Gumroad", desc:"Easiest way to sell PDFs and courses", affiliateLink:"https://gumroad.com", badge:"" },
    { id:202, name:"Lemon Squeezy", desc:"Better for SaaS and subscriptions", affiliateLink:"https://lemonsqueezy.com", badge:"Affiliate" },
    { id:203, name:"Podia", desc:"All-in-one course and membership platform", affiliateLink:"https://podia.com", badge:"" },
  ]},
  { id:3, cat:"🎙️ Podcasting", items:[
    { id:301, name:"Buzzsprout", desc:"Best podcast hosting for beginners", affiliateLink:"https://buzzsprout.com", badge:"Affiliate" },
    { id:302, name:"Riverside.fm", desc:"High-quality remote podcast recording", affiliateLink:"https://riverside.fm", badge:"Recommended" },
    { id:303, name:"Descript", desc:"Edit audio like a document — game changer", affiliateLink:"https://descript.com", badge:"Affiliate" },
  ]},
];

const SUBS_INIT = [
  { id:1, email:"sarah.k@gmail.com", name:"Sarah K.", date:"Apr 15, 2025", source:"Homepage" },
  { id:2, email:"james.m@outlook.com", name:"James M.", date:"Apr 14, 2025", source:"Podcast" },
  { id:3, email:"priya.v@yahoo.com", name:"Priya V.", date:"Apr 13, 2025", source:"Homepage" },
  { id:4, email:"daniel.o@gmail.com", name:"Daniel O.", date:"Apr 12, 2025", source:"Resources" },
];

const CATS       = ["All","Growth","Monetization","Branding","Email","Content"];
const PROD_TYPES = ["Course","Ebook","Template Pack","Coaching","Community","Workshop","Software"];
const CURRENCIES = ["USD","UGX","EUR","GBP","KES","NGN"];
const BADGES     = ["","Recommended","Affiliate","New","Popular","Sponsored"];
const CHART_D    = [420,780,1100,1560,2100,2780,3410,3847];
const CHART_M    = ["Sep","Oct","Nov","Dec","Jan","Feb","Mar","Apr"];

const fmtPrice = (p, c) => c === "UGX" ? `UGX ${Number(p).toLocaleString()}` : `$${p}`;
const fmtTime  = s => `${Math.floor(s/60)}:${Math.floor(s%60).toString().padStart(2,"0")}`;

/* ─── PRIMITIVES ─────────────────────────────────────────── */
function Btn({ children, onClick, variant="fill", size="md", full=false, disabled=false }) {
  const [h,setH]=useState(false);
  const sz={sm:{padding:"8px 16px",fontSize:13},md:{padding:"11px 22px",fontSize:15},lg:{padding:"14px 30px",fontSize:16}}[size];
  const v=variant==="fill"?{background:h?C.accentH:C.accent,color:"#fff",border:"none"}
    :variant==="outline"?{background:h?C.accentBg:"transparent",color:C.accent,border:`1.5px solid ${C.accent}`}
    :variant==="danger"?{background:h?"#fca5a5":C.errorBg,color:C.error,border:`1.5px solid #fca5a5`}
    :{background:h?C.border:"transparent",color:C.text,border:`1.5px solid ${C.border}`};
  return <button onClick={onClick} disabled={disabled} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{...sz,...v,fontFamily:fb,fontWeight:600,cursor:disabled?"not-allowed":"pointer",borderRadius:6,transition:"all .15s",opacity:disabled?.55:1,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:6,width:full?"100%":"auto",whiteSpace:"nowrap",boxSizing:"border-box"}}>
    {children}
  </button>;
}

function Tag({ children, active, onClick, color }) {
  const [h,setH]=useState(false);
  const bg=color==="green"?C.successBg:color==="orange"?C.warnBg:color==="red"?C.errorBg:active?C.accent:h&&onClick?C.accentBg:C.cardAlt;
  const tc=color==="green"?C.success:color==="orange"?C.warn:color==="red"?C.error:active?"#fff":C.muted;
  const bc=color==="green"?C.success:color==="orange"?C.warn:color==="red"?C.error:active?C.accent:h&&onClick?C.accent:C.border;
  return <span onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{display:"inline-block",padding:"3px 11px",borderRadius:20,fontSize:12,fontWeight:700,fontFamily:fb,cursor:onClick?"pointer":"default",transition:"all .15s",background:bg,color:tc,border:`1.5px solid ${bc}`}}>
    {children}
  </span>;
}

function Inp({ label, value, onChange, placeholder, type="text", multiline=false, rows=3, help="" }) {
  const s={fontFamily:fb,fontSize:15,padding:"11px 14px",border:`1.5px solid ${C.border}`,borderRadius:6,background:C.card,color:C.text,outline:"none",width:"100%",boxSizing:"border-box",resize:multiline?"vertical":"none",lineHeight:1.6};
  return <div style={{marginBottom:16}}>
    {label&&<label style={{display:"block",fontFamily:fb,fontSize:12,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:6}}>{label}</label>}
    {multiline?<textarea value={value} onChange={onChange} rows={rows} placeholder={placeholder} style={s}/>:<input type={type} value={value} onChange={onChange} placeholder={placeholder} style={s}/>}
    {help&&<p style={{fontFamily:fb,fontSize:12,color:C.muted,margin:"4px 0 0",lineHeight:1.5}}>{help}</p>}
  </div>;
}

function Sel({ label, value, onChange, options }) {
  return <div style={{marginBottom:16}}>
    {label&&<label style={{display:"block",fontFamily:fb,fontSize:12,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:6}}>{label}</label>}
    <select value={value} onChange={onChange} style={{fontFamily:fb,fontSize:15,padding:"11px 14px",border:`1.5px solid ${C.border}`,borderRadius:6,width:"100%",outline:"none",background:C.card,color:C.text}}>
      {options.map(o=><option key={o.v||o} value={o.v||o}>{o.l||o}</option>)}
    </select>
  </div>;
}

function Toast({ msg, type, onClose }) {
  useEffect(()=>{const t=setTimeout(onClose,3800);return()=>clearTimeout(t);},[]);
  const ok=type==="success";
  return <div style={{position:"fixed",bottom:20,right:20,zIndex:9999,background:ok?C.successBg:C.errorBg,border:`1.5px solid ${ok?C.success:C.error}`,color:ok?C.success:C.error,borderRadius:8,padding:"12px 18px",fontFamily:fb,fontSize:14,fontWeight:700,boxShadow:"0 4px 24px rgba(0,0,0,.15)",display:"flex",alignItems:"center",gap:10,maxWidth:340,left:20,right:20}}>
    {ok?"✓":"✗"} <span style={{flex:1}}>{msg}</span>
    <span onClick={onClose} style={{cursor:"pointer",opacity:.5,fontSize:18,flexShrink:0}}>✕</span>
  </div>;
}

function Modal({ children, onClose, title, wide=false }) {
  return <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.6)",zIndex:1000,display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"20px 16px",overflowY:"auto"}}>
    <div onClick={e=>e.stopPropagation()} style={{background:C.card,borderRadius:12,width:"100%",maxWidth:wide?820:520,padding:"24px 20px",marginTop:10,boxSizing:"border-box"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <h3 style={{fontFamily:fd,fontSize:20,fontWeight:700,color:C.text,margin:0}}>{title}</h3>
        <span onClick={onClose} style={{cursor:"pointer",fontSize:20,color:C.muted,padding:4}}>✕</span>
      </div>
      {children}
    </div>
  </div>;
}

/* ─── BEEHIIV EMAIL CAPTURE ──────────────────────────────── */
function EmailCapture({ variant="inline" }) {
  const ref = useRef(null);
  useEffect(() => {
    // Load Beehiiv script once
    if (!document.getElementById("beehiiv-loader")) {
      const s = document.createElement("script");
      s.id = "beehiiv-loader";
      s.src = "https://subscribe-forms.beehiiv.com/v3/loader.js";
      s.async = true;
      s.setAttribute("data-beehiiv-form", BEEHIIV_FORM_ID);
      document.head.appendChild(s);
    } else {
      // Script already present — try to re-init for this instance
      setTimeout(() => {
        try {
          if (window.beehiivForms?.init) window.beehiivForms.init();
          else if (window.beehiiv?.initialize) window.beehiiv.initialize();
        } catch (_) {}
      }, 300);
    }
  }, []);
  const minH = variant === "hero" ? 130 : 90;
  return (
    <div style={{width:"100%"}}>
      <div ref={ref} data-beehiiv-form={BEEHIIV_FORM_ID}
        style={{width:"100%",minHeight:minH,borderRadius:8,overflow:"hidden"}}/>
      <p style={{fontFamily:fb,fontSize:11,color:C.muted,margin:"6px 0 0",textAlign:"center"}}>
        No spam · Unsubscribe anytime
      </p>
    </div>
  );
}

/* ─── AUDIO PLAYER ───────────────────────────────────────── */
function AudioPlayer({ src, title, compact=false }) {
  const ref=useRef(null);
  const [playing,setPlaying]=useState(false);
  const [current,setCurrent]=useState(0);
  const [dur,setDur]=useState(0);
  const [vol,setVol]=useState(1);
  const toggle=()=>{if(!ref.current)return;if(playing){ref.current.pause();setPlaying(false);}else{ref.current.play().catch(()=>{});setPlaying(true);}};
  const seek=(e)=>{if(!ref.current||!dur)return;const r=e.currentTarget.getBoundingClientRect();const pct=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));ref.current.currentTime=pct*dur;setCurrent(pct*dur);};
  const pct=dur?(current/dur)*100:0;
  const audio=<audio ref={ref} src={src} onTimeUpdate={()=>setCurrent(ref.current?.currentTime||0)} onLoadedMetadata={()=>setDur(ref.current?.duration||0)} onEnded={()=>setPlaying(false)}/>;
  if(compact) return <div style={{display:"flex",alignItems:"center",gap:10,background:C.dark,borderRadius:8,padding:"9px 13px"}}>
    {audio}
    <button onClick={toggle} style={{width:32,height:32,borderRadius:"50%",background:C.accent,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0,color:"#fff"}}>{playing?"⏸":"▶"}</button>
    <div style={{flex:1,minWidth:0}}>
      <div style={{fontFamily:fb,fontSize:11,fontWeight:600,color:C.darkText,marginBottom:4,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{title}</div>
      <div onClick={seek} style={{height:3,background:"rgba(255,255,255,.2)",borderRadius:2,cursor:"pointer"}}>
        <div style={{height:"100%",width:`${pct}%`,background:C.accent,borderRadius:2,transition:"width .1s"}}/>
      </div>
    </div>
    <span style={{fontFamily:fb,fontSize:10,color:"rgba(240,237,228,.5)",flexShrink:0}}>{fmtTime(current)}</span>
  </div>;
  return <div style={{background:C.dark,borderRadius:12,padding:"18px 20px"}}>
    {audio}
    <div onClick={seek} style={{height:4,background:"rgba(255,255,255,.15)",borderRadius:2,cursor:"pointer",marginBottom:14,position:"relative"}}>
      <div style={{height:"100%",width:`${pct}%`,background:C.accent,borderRadius:2,transition:"width .15s"}}/>
      <div style={{position:"absolute",top:"50%",left:`${pct}%`,transform:"translate(-50%,-50%)",width:12,height:12,borderRadius:"50%",background:C.accent,transition:"left .15s"}}/>
    </div>
    <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
      <button onClick={()=>{if(ref.current)ref.current.currentTime=Math.max(0,current-15);}} style={{background:"none",border:"none",cursor:"pointer",color:"rgba(240,237,228,.6)",fontSize:12,fontFamily:fb,fontWeight:700,padding:0}}>↺15</button>
      <button onClick={toggle} style={{width:46,height:46,borderRadius:"50%",background:C.accent,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>
        <span style={{color:"#fff",marginLeft:playing?0:2}}>{playing?"⏸":"▶"}</span>
      </button>
      <button onClick={()=>{if(ref.current)ref.current.currentTime=Math.min(dur,current+15);}} style={{background:"none",border:"none",cursor:"pointer",color:"rgba(240,237,228,.6)",fontSize:12,fontFamily:fb,fontWeight:700,padding:0}}>15↻</button>
      <span style={{fontFamily:fb,fontSize:12,color:"rgba(240,237,228,.7)",marginLeft:"auto"}}>{fmtTime(current)} / {dur?fmtTime(dur):"--:--"}</span>
      <div style={{display:"flex",alignItems:"center",gap:5}}>
        <span>🔊</span>
        <input type="range" min={0} max={1} step={0.05} value={vol} onChange={e=>{const v=parseFloat(e.target.value);setVol(v);if(ref.current)ref.current.volume=v;}} style={{width:60,accentColor:C.accent}}/>
      </div>
    </div>
  </div>;
}

/* ─── NAV ────────────────────────────────────────────────── */
function Nav({ page, nav, adminAuth }) {
  const { isMobile }=useResponsive();
  const [open,setOpen]=useState(false);
  const isAdmin=page.startsWith("admin");
  const pub=[["blog","Blog"],["podcast","Podcast"],["products","Products"],["about","About"],["resources","Resources"]];
  const adm=[["admin-dash","📊 Dash"],["admin-posts","📝 Posts"],["admin-products","📦 Products"],["admin-resources","🔗 Resources"],["admin-podcasts","🎙️ Podcasts"],["admin-subs","👥 Subs"]];
  const items=isAdmin?adm:pub;
  const go=p=>{nav(p);setOpen(false);};
  return <nav style={{position:"sticky",top:0,zIndex:300,background:isAdmin?C.dark:C.bg,borderBottom:`1px solid ${isAdmin?"rgba(255,255,255,.08)":C.border}`}}>
    <div style={{maxWidth:1260,margin:"0 auto",padding:"0 16px",display:"flex",alignItems:"center",height:58,gap:8}}>
      <span onClick={()=>go(isAdmin?"admin-dash":"home")} style={{fontFamily:fd,fontSize:20,fontWeight:900,color:isAdmin?C.darkText:C.text,cursor:"pointer",letterSpacing:"-.025em",flexShrink:0,marginRight:8}}>
        {isAdmin?"⚡ Admin":"Alias Jibril"}
      </span>
      {!isMobile&&<div style={{display:"flex",gap:2,flex:1,overflowX:"auto"}}>
        {items.map(([p,l])=><span key={p} onClick={()=>go(p)} style={{fontFamily:fb,fontSize:14,fontWeight:page===p?700:500,cursor:"pointer",padding:"5px 10px",borderRadius:5,whiteSpace:"nowrap",color:page===p?C.accent:isAdmin?"rgba(240,237,228,.6)":C.muted,background:page===p?(isAdmin?"rgba(201,83,10,.15)":C.accentBg):"transparent"}}>{l}</span>)}
      </div>}
      <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
        {!isAdmin&&!isMobile&&<><span onClick={()=>go("admin-login")} style={{fontFamily:fb,fontSize:12,color:C.muted,cursor:"pointer",opacity:.35}}>Admin</span><Btn size="sm">Subscribe</Btn></>}
        {isAdmin&&!isMobile&&<span onClick={()=>go("home")} style={{fontFamily:fb,fontSize:12,color:"rgba(240,237,228,.35)",cursor:"pointer"}}>← Site</span>}
        {isMobile&&<button onClick={()=>setOpen(o=>!o)} style={{background:"none",border:"none",cursor:"pointer",color:isAdmin?C.darkText:C.text,fontSize:24,padding:"4px",lineHeight:1}}>{open?"✕":"☰"}</button>}
      </div>
    </div>
    {isMobile&&open&&<div style={{background:isAdmin?C.darkCard:C.card,borderTop:`1px solid ${isAdmin?"rgba(255,255,255,.08)":C.border}`,paddingBottom:8}}>
      {items.map(([p,l])=><div key={p} onClick={()=>go(p)} style={{fontFamily:fb,fontSize:15,fontWeight:page===p?700:500,padding:"13px 16px",cursor:"pointer",color:page===p?C.accent:isAdmin?"rgba(240,237,228,.7)":C.text,background:page===p?(isAdmin?"rgba(201,83,10,.15)":C.accentBg):"transparent",borderBottom:`1px solid ${isAdmin?"rgba(255,255,255,.05)":C.border}`}}>{l}</div>)}
      {!isAdmin&&<div style={{padding:"12px 16px"}}><Btn full onClick={()=>go("home")}>Subscribe Free</Btn></div>}
    </div>}
  </nav>;
}

/* ─── FOOTER ─────────────────────────────────────────────── */
function Footer({ nav }) {
  const {isMobile}=useResponsive();
  return <footer style={{background:C.dark,padding:`${isMobile?36:52}px 16px 28px`}}>
    <div style={{maxWidth:1260,margin:"0 auto"}}>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"2fr 1fr 1fr 1fr",gap:isMobile?24:40,marginBottom:32}}>
        <div>
          <div style={{fontFamily:fd,fontSize:22,fontWeight:900,color:C.darkText,marginBottom:10}}>Alias Jibril</div>
          <p style={{fontFamily:fb,fontSize:14,color:"rgba(240,237,228,.5)",lineHeight:1.7,margin:0,maxWidth:240}}>Teaching beginners how to build a profitable online presence through content, podcasts, products, and email.</p>
        </div>
        {!isMobile&&<>
          <div>
            <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:"rgba(240,237,228,.3)",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>Content</div>
            {[["blog","Blog"],["podcast","Podcast"],["products","Products"],["about","About"]].map(([p,l])=><div key={p} onClick={()=>nav(p)} style={{fontFamily:fb,fontSize:14,color:"rgba(240,237,228,.5)",cursor:"pointer",marginBottom:8}}>{l}</div>)}
          </div>
          <div>
            <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:"rgba(240,237,228,.3)",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>More</div>
            {[["resources","Resources"],["about","About"]].map(([p,l])=><div key={p} onClick={()=>nav(p)} style={{fontFamily:fb,fontSize:14,color:"rgba(240,237,228,.5)",cursor:"pointer",marginBottom:8}}>{l}</div>)}
          </div>
          <div>
            <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:"rgba(240,237,228,.3)",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>Connect</div>
            {["𝕏 Twitter","▶ YouTube","🎙 Podcast","📸 Instagram"].map(s=><div key={s} style={{fontFamily:fb,fontSize:14,color:"rgba(240,237,228,.5)",marginBottom:8,cursor:"pointer"}}>{s}</div>)}
          </div>
        </>}
      </div>
      <div style={{borderTop:"1px solid rgba(255,255,255,.07)",paddingTop:20,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
        <span style={{fontFamily:fb,fontSize:12,color:"rgba(240,237,228,.22)"}}>© 2025 Alias Jibril. All rights reserved.</span>
        <span style={{fontFamily:fb,fontSize:12,color:"rgba(240,237,228,.22)"}}>Built for creators 🌍</span>
      </div>
    </div>
  </footer>;
}

/* ─── HOME PAGE ──────────────────────────────────────────── */
function HomePage({ posts, products, podcasts, nav, setPost, setProd, onSubscribe }) {
  const {isMobile,isTablet}=useResponsive();
  const featured=posts.filter(p=>p.featured&&p.published).slice(0,2);
  const latestPod=podcasts.filter(p=>p.published)[0];
  return <div style={{background:C.bg}}>
    {/* HERO */}
    <section style={{maxWidth:1260,margin:"0 auto",padding:`${isMobile?48:80}px 16px ${isMobile?40:70}px`}}>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1.1fr 1fr",gap:isMobile?32:60,alignItems:"center"}}>
        <div>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,background:C.accentBg,border:`1px solid ${C.accent}30`,borderRadius:20,padding:"5px 14px",marginBottom:22}}>
            <span style={{width:7,height:7,borderRadius:"50%",background:C.accent,display:"inline-block",animation:"pulse 2s infinite"}}/>
            <span style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.07em"}}>3,847 CREATORS SUBSCRIBED</span>
          </div>
          <h1 style={{fontFamily:fd,fontSize:`clamp(32px,${isMobile?9:4.5}vw,60px)`,fontWeight:900,lineHeight:1.05,color:C.text,margin:"0 0 18px",letterSpacing:"-.025em"}}>
            Build Your Audience.<br/><em style={{color:C.accent}}>Monetize</em> Your Knowledge.
          </h1>
          <p style={{fontFamily:fb,fontSize:isMobile?16:18,lineHeight:1.75,color:C.muted,margin:"0 0 32px",maxWidth:420}}>
            I teach beginners how to grow from zero to their first $1,000 online — through content, podcasts, email lists, and digital products.
          </p>
          <EmailCapture variant="hero"/>
        </div>
        {!isMobile&&<div style={{background:"linear-gradient(135deg,#FBE8DF,#F4F1EA)",borderRadius:16,padding:28,border:`1px solid ${C.accent}20`}}>
          <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:14}}>🎁 FREE WHEN YOU SUBSCRIBE</div>
          <h3 style={{fontFamily:fd,fontSize:21,fontWeight:700,color:C.text,margin:"0 0 10px"}}>The Creator Fast-Track Bundle</h3>
          {["5-Day Email List Bootcamp","The $0 → $1K Online Roadmap","90-Day Content Calendar Template"].map((item,i)=><div key={i} style={{display:"flex",gap:10,marginBottom:10,alignItems:"flex-start"}}>
            <span style={{color:C.success,fontWeight:800,fontSize:14,flexShrink:0,marginTop:2}}>✓</span>
            <span style={{fontFamily:fb,fontSize:14,color:C.text,fontWeight:500,lineHeight:1.4}}>{item}</span>
          </div>)}
          <div style={{marginTop:16,paddingTop:14,borderTop:`1px solid ${C.accent}20`,display:"flex",gap:16,justifyContent:"space-around"}}>
            {[["3,847+","Subscribers"],["40%","Open Rate"],["4.9★","Rating"]].map(([v,l])=><div key={l} style={{textAlign:"center"}}>
              <div style={{fontFamily:fd,fontSize:20,fontWeight:900,color:C.accent}}>{v}</div>
              <div style={{fontFamily:fb,fontSize:11,color:C.muted}}>{l}</div>
            </div>)}
          </div>
        </div>}
      </div>
    </section>

    {/* LATEST PODCAST */}
    {latestPod&&<section style={{background:C.dark,padding:`${isMobile?32:48}px 16px`}}>
      <div style={{maxWidth:1260,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:18}}>
          <span style={{width:8,height:8,borderRadius:"50%",background:C.accent,display:"inline-block",animation:"pulse 2s infinite"}}/>
          <span style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.08em",textTransform:"uppercase"}}>LATEST EPISODE</span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"auto 1fr",gap:isMobile?16:28,alignItems:"center"}}>
          <img src={latestPod.cover} alt="" style={{width:isMobile?"100%":120,height:isMobile?180:120,objectFit:"cover",borderRadius:10,flexShrink:0}}/>
          <div>
            <div style={{fontFamily:fb,fontSize:12,color:"rgba(240,237,228,.5)",marginBottom:5}}>S{latestPod.season} E{latestPod.ep} · {latestPod.duration} · {latestPod.date}</div>
            <h3 style={{fontFamily:fd,fontSize:isMobile?18:24,fontWeight:700,color:C.darkText,margin:"0 0 8px",lineHeight:1.2}}>{latestPod.title}</h3>
            <p style={{fontFamily:fb,fontSize:14,color:"rgba(240,237,228,.6)",margin:"0 0 14px",lineHeight:1.6}}>{latestPod.desc}</p>
            <AudioPlayer src={latestPod.audio} title={latestPod.title}/>
          </div>
        </div>
        <div style={{marginTop:16,textAlign:"right"}}><Btn onClick={()=>nav("podcast")} variant="outline">All Episodes →</Btn></div>
      </div>
    </section>}

    {/* START HERE */}
    <section style={{background:C.cardAlt,padding:"26px 16px"}}>
      <div style={{maxWidth:1260,margin:"0 auto",display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"}}>
        <h2 style={{fontFamily:fd,fontSize:17,fontWeight:700,color:C.text,margin:0,flexShrink:0}}>New here? Begin with →</h2>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {[["📖","Beginner Guide","blog"],["🎙️","Podcast","podcast"],["💰","First $1K","products"]].map(([icon,label,p])=><div key={label} onClick={()=>nav(p)}
            style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:"8px 14px",cursor:"pointer",display:"flex",gap:6,alignItems:"center",transition:"all .15s"}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=C.accent;e.currentTarget.style.background=C.accentBg;}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.background=C.card;}}>
            <span>{icon}</span><span style={{fontFamily:fb,fontSize:13,fontWeight:600,color:C.text}}>{label}</span>
          </div>)}
        </div>
      </div>
    </section>

    {/* FEATURED POSTS */}
    <section style={{maxWidth:1260,margin:"0 auto",padding:`${isMobile?40:64}px 16px`}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:28}}>
        <div>
          <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:6}}>LATEST ARTICLES</div>
          <h2 style={{fontFamily:fd,fontSize:isMobile?26:34,fontWeight:700,color:C.text,margin:0}}>Popular on the Blog</h2>
        </div>
        <Btn onClick={()=>nav("blog")} variant="ghost" size="sm">All Posts →</Btn>
      </div>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:18}}>
        {featured.map(post=><div key={post.id} onClick={()=>{setPost(post.id);nav("post");}}
          style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,overflow:"hidden",cursor:"pointer",transition:"transform .2s,box-shadow .2s"}}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 8px 28px rgba(0,0,0,.08)";}}
          onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
          <img src={post.img} alt="" style={{width:"100%",height:isMobile?160:200,objectFit:"cover"}}/>
          <div style={{padding:isMobile?16:22}}>
            <div style={{display:"flex",gap:8,marginBottom:8,alignItems:"center",flexWrap:"wrap"}}><Tag>{post.category}</Tag><span style={{fontFamily:fb,fontSize:12,color:C.muted}}>{post.date} · {post.readTime}</span></div>
            <h3 style={{fontFamily:fd,fontSize:isMobile?18:22,fontWeight:700,color:C.text,margin:"0 0 8px",lineHeight:1.2}}>{post.title}</h3>
            <p style={{fontFamily:fb,fontSize:14,color:C.muted,lineHeight:1.65,margin:0}}>{post.excerpt}</p>
          </div>
        </div>)}
      </div>
    </section>

    {/* PRODUCTS */}
    <section style={{background:C.cardAlt,padding:`${isMobile?40:64}px 16px`}}>
      <div style={{maxWidth:1260,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:8}}>COURSES & PRODUCTS</div>
          <h2 style={{fontFamily:fd,fontSize:isMobile?26:36,fontWeight:700,color:C.text,margin:"0 0 8px"}}>Learn. Build. Earn.</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":isTablet?"1fr 1fr":"repeat(3,1fr)",gap:16}}>
          {products.filter(p=>p.active).slice(0,3).map(prod=><div key={prod.id} onClick={()=>{setProd(prod.id);nav("product");}}
            style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,overflow:"hidden",cursor:"pointer",position:"relative",transition:"transform .2s,box-shadow .2s"}}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 6px 24px rgba(0,0,0,.08)";}}
            onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
            {prod.popular&&<div style={{position:"absolute",top:10,right:10,background:C.accent,color:"#fff",fontFamily:fb,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20}}>POPULAR</div>}
            <img src={prod.img} alt="" style={{width:"100%",height:160,objectFit:"cover"}}/>
            <div style={{padding:16}}>
              <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:4}}>{prod.type}</div>
              <h3 style={{fontFamily:fd,fontSize:18,fontWeight:700,color:C.text,margin:"0 0 4px",lineHeight:1.2}}>{prod.title}</h3>
              <p style={{fontFamily:fb,fontSize:13,color:C.muted,margin:"0 0 12px",lineHeight:1.5}}>{prod.tagline}</p>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontFamily:fd,fontSize:22,fontWeight:900,color:C.text}}>{fmtPrice(prod.price,prod.currency)}</span>
                <Btn size="sm">Get Access</Btn>
              </div>
            </div>
          </div>)}
        </div>
        <div style={{textAlign:"center",marginTop:24}}><Btn onClick={()=>nav("products")} variant="outline">View All Products →</Btn></div>
      </div>
    </section>

    {/* STATS */}
    <section style={{maxWidth:1260,margin:"0 auto",padding:`${isMobile?36:52}px 16px`}}>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr 1fr":"repeat(4,1fr)",gap:12}}>
        {[["3,847+","Email Subscribers"],[`${podcasts.filter(p=>p.published).length}`,"Podcast Episodes"],["$7,200/mo","Student Results"],["4.9★","Average Rating"]].map(([v,l])=><div key={l} style={{padding:"18px 14px",background:C.card,border:`1px solid ${C.border}`,borderRadius:10,textAlign:"center"}}>
          <div style={{fontFamily:fd,fontSize:isMobile?24:30,fontWeight:900,color:C.accent,marginBottom:4}}>{v}</div>
          <div style={{fontFamily:fb,fontSize:12,color:C.muted,fontWeight:500}}>{l}</div>
        </div>)}
      </div>
    </section>
  </div>;
}

/* ─── BLOG ───────────────────────────────────────────────── */
function BlogPage({ posts, nav, setPost, cat, setCat, onSubscribe }) {
  const {isMobile}=useResponsive();
  const filtered=cat==="All"?posts.filter(p=>p.published):posts.filter(p=>p.published&&p.category===cat);
  return <div style={{maxWidth:1260,margin:"0 auto",padding:`${isMobile?36:56}px 16px`}}>
    <div style={{marginBottom:32}}>
      <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:8}}>THE BLOG</div>
      <h1 style={{fontFamily:fd,fontSize:"clamp(28px,5vw,48px)",fontWeight:900,color:C.text,margin:"0 0 8px",letterSpacing:"-.025em"}}>Articles & Insights</h1>
      <p style={{fontFamily:fb,fontSize:16,color:C.muted,margin:0}}>Practical guides on growing your audience and income online.</p>
    </div>
    <div style={{display:"flex",gap:8,marginBottom:28,flexWrap:"wrap"}}>{CATS.map(c=><Tag key={c} active={cat===c} onClick={()=>setCat(c)}>{c}</Tag>)}</div>
    <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"2fr 1fr",gap:28}}>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {filtered.map(post=><div key={post.id} onClick={()=>{setPost(post.id);nav("post");}}
          style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden",cursor:"pointer",display:"flex",transition:"transform .15s"}}
          onMouseEnter={e=>e.currentTarget.style.transform="translateX(4px)"} onMouseLeave={e=>e.currentTarget.style.transform=""}>
          {!isMobile&&<img src={post.img} alt="" style={{width:160,flexShrink:0,objectFit:"cover"}}/>}
          <div style={{padding:isMobile?16:20}}>
            <div style={{display:"flex",gap:8,marginBottom:8,alignItems:"center",flexWrap:"wrap"}}><Tag>{post.category}</Tag><span style={{fontFamily:fb,fontSize:12,color:C.muted}}>{post.date} · {post.readTime}</span></div>
            <h3 style={{fontFamily:fd,fontSize:isMobile?17:20,fontWeight:700,color:C.text,margin:"0 0 6px",lineHeight:1.2}}>{post.title}</h3>
            <p style={{fontFamily:fb,fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>{post.excerpt}</p>
          </div>
        </div>)}
        {!filtered.length&&<div style={{fontFamily:fb,color:C.muted,padding:36,textAlign:"center",background:C.card,borderRadius:10,border:`1px solid ${C.border}`}}>No posts in this category yet.</div>}
      </div>
      {!isMobile&&<div>
        <div style={{background:C.accentBg,border:`1px solid ${C.accent}20`,borderRadius:10,padding:22,marginBottom:18}}>
          <h3 style={{fontFamily:fd,fontSize:20,fontWeight:700,color:C.text,margin:"0 0 8px"}}>Free Weekly Insights</h3>
          <p style={{fontFamily:fb,fontSize:14,color:C.muted,margin:"0 0 14px"}}>Join 3,847 creators.</p>
          <EmailCapture/>
        </div>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:20}}>
          <h3 style={{fontFamily:fd,fontSize:17,fontWeight:700,color:C.text,margin:"0 0 14px"}}>Topics</h3>
          {CATS.filter(c=>c!=="All").map(c=><div key={c} onClick={()=>setCat(c)} style={{display:"flex",justifyContent:"space-between",cursor:"pointer",padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
            <span style={{fontFamily:fb,fontSize:14,color:cat===c?C.accent:C.text,fontWeight:cat===c?700:400}}>{c}</span>
            <span style={{fontFamily:fb,fontSize:13,color:C.muted}}>{posts.filter(p=>p.published&&p.category===c).length}</span>
          </div>)}
        </div>
      </div>}
    </div>
    {isMobile&&<div style={{marginTop:28,background:C.accentBg,border:`1px solid ${C.accent}20`,borderRadius:10,padding:18}}>
      <h3 style={{fontFamily:fd,fontSize:18,fontWeight:700,color:C.text,margin:"0 0 6px"}}>Join the Newsletter</h3>
      <EmailCapture/>
    </div>}
  </div>;
}

/* ─── SINGLE POST ────────────────────────────────────────── */
function PostPage({ post, nav, onSubscribe }) {
  const {isMobile}=useResponsive();
  if(!post) return null;
  return <div style={{maxWidth:1260,margin:"0 auto",padding:`${isMobile?32:48}px 16px`}}>
    <div style={{maxWidth:720,margin:"0 auto"}}>
      <span onClick={()=>nav("blog")} style={{display:"inline-flex",alignItems:"center",gap:6,fontFamily:fb,fontSize:14,color:C.muted,cursor:"pointer",marginBottom:24,fontWeight:600}}>← Blog</span>
      <div style={{display:"flex",gap:8,marginBottom:12,alignItems:"center",flexWrap:"wrap"}}><Tag>{post.category}</Tag><span style={{fontFamily:fb,fontSize:13,color:C.muted}}>{post.date} · {post.readTime} read</span></div>
      <h1 style={{fontFamily:fd,fontSize:`clamp(24px,${isMobile?8:4}vw,44px)`,fontWeight:900,color:C.text,margin:"0 0 16px",lineHeight:1.1,letterSpacing:"-.025em"}}>{post.title}</h1>
      <p style={{fontFamily:fb,fontSize:isMobile?15:18,color:C.muted,lineHeight:1.65,margin:"0 0 24px",fontStyle:"italic"}}>{post.excerpt}</p>
      <img src={post.img} alt="" style={{width:"100%",borderRadius:10,marginBottom:32,height:isMobile?200:280,objectFit:"cover"}}/>
      <div style={{borderTop:`3px solid ${C.accent}`,paddingTop:26}}>
        {post.content.split("\n\n").map((p,i)=><p key={i} style={{fontFamily:fb,fontSize:isMobile?15:17,lineHeight:1.82,color:C.text,margin:"0 0 18px"}}>{p}</p>)}
      </div>
      <div style={{background:C.accentBg,border:`1px solid ${C.accent}20`,borderRadius:10,padding:isMobile?18:26,marginTop:36,textAlign:"center"}}>
        <h3 style={{fontFamily:fd,fontSize:isMobile?18:22,fontWeight:700,color:C.text,margin:"0 0 6px"}}>Enjoyed this? Get more weekly.</h3>
        <p style={{fontFamily:fb,fontSize:14,color:C.muted,margin:"0 0 16px"}}>Join 3,847 creators.</p>
        <EmailCapture/>
      </div>
    </div>
  </div>;
}

/* ─── PODCAST PAGE ───────────────────────────────────────── */
function PodcastPage({ podcasts, nav, onSubscribe }) {
  const {isMobile,isTablet}=useResponsive();
  const [active,setActive]=useState(null);
  const published=podcasts.filter(p=>p.published);
  const latest=published[0];
  const platforms=[{name:"Spotify",icon:"🎵"},{name:"Apple Podcasts",icon:"🎧"},{name:"Google Podcasts",icon:"🎙️"},{name:"RSS Feed",icon:"📡"}];
  return <div style={{background:C.bg}}>
    {/* Header */}
    <div style={{background:C.dark}}>
      <div style={{maxWidth:1260,margin:"0 auto",padding:`${isMobile?40:72}px 16px ${isMobile?32:56}px`}}>
        <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"auto 1fr",gap:isMobile?20:40,alignItems:"center"}}>
          {latest&&<div style={{width:isMobile?"100%":160,height:isMobile?200:160,borderRadius:14,overflow:"hidden",border:`3px solid ${C.accent}`,flexShrink:0}}>
            <img src={latest.cover} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          </div>}
          <div>
            <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10}}>🎙️ THE PODCAST</div>
            <h1 style={{fontFamily:fd,fontSize:`clamp(26px,${isMobile?8:4}vw,52px)`,fontWeight:900,color:C.darkText,margin:"0 0 12px",lineHeight:1.1}}>The Alias Jibril Show</h1>
            <p style={{fontFamily:fb,fontSize:isMobile?14:17,color:"rgba(240,237,228,.65)",lineHeight:1.7,margin:"0 0 20px",maxWidth:520}}>Real talk on building your online business from the ground up. No fluff — just strategies, stories, and systems that actually work.</p>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {platforms.map(p=><div key={p.name} style={{display:"flex",alignItems:"center",gap:6,background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.12)",borderRadius:8,padding:"7px 12px",cursor:"pointer"}}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.14)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.08)"}>
                <span>{p.icon}</span><span style={{fontFamily:fb,fontSize:12,fontWeight:600,color:C.darkText}}>{p.name}</span>
              </div>)}
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Episodes */}
    <div style={{maxWidth:1260,margin:"0 auto",padding:`${isMobile?32:52}px 16px`}}>
      <div style={{display:"grid",gridTemplateColumns:isMobile||isTablet?"1fr":"2fr 1fr",gap:28,alignItems:"start"}}>
        <div>
          <h2 style={{fontFamily:fd,fontSize:isMobile?22:30,fontWeight:700,color:C.text,margin:"0 0 20px"}}>All Episodes</h2>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            {published.map(ep=><div key={ep.id} style={{background:C.card,border:`1px solid ${active===ep.id?C.accent:C.border}`,borderRadius:12,overflow:"hidden",transition:"border-color .2s"}}>
              <div style={{display:"flex",cursor:"pointer"}} onClick={()=>setActive(active===ep.id?null:ep.id)}>
                <div style={{position:"relative",flexShrink:0,width:isMobile?80:110}}>
                  <img src={ep.cover} alt="" style={{width:"100%",height:"100%",objectFit:"cover",minHeight:isMobile?80:110}}/>
                  <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.3)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <div style={{width:30,height:30,borderRadius:"50%",background:active===ep.id?"rgba(201,83,10,.9)":"rgba(255,255,255,.8)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>
                      {active===ep.id?"⏸":"▶"}
                    </div>
                  </div>
                </div>
                <div style={{padding:isMobile?"10px 12px":"14px 18px",flex:1}}>
                  <div style={{fontFamily:fb,fontSize:11,color:C.muted,marginBottom:4}}>S{ep.season} E{ep.ep} · {ep.duration} · {ep.date}</div>
                  <h3 style={{fontFamily:fd,fontSize:isMobile?15:18,fontWeight:700,color:C.text,margin:"0 0 4px",lineHeight:1.2}}>{ep.title}</h3>
                  <p style={{fontFamily:fb,fontSize:12,color:C.muted,lineHeight:1.55,margin:0,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{ep.desc}</p>
                </div>
              </div>
              {active===ep.id&&<div style={{padding:"0 14px 14px"}}>
                <p style={{fontFamily:fb,fontSize:13,color:C.muted,lineHeight:1.7,margin:"8px 0 12px"}}>{ep.desc}</p>
                <AudioPlayer src={ep.audio} title={ep.title}/>
              </div>}
            </div>)}
            {!published.length&&<div style={{background:C.card,borderRadius:10,border:`1px solid ${C.border}`,padding:40,textAlign:"center"}}>
              <div style={{fontSize:36,marginBottom:10}}>🎙️</div>
              <h3 style={{fontFamily:fd,fontSize:18,fontWeight:700,color:C.text,marginBottom:6}}>Episodes coming soon</h3>
              <p style={{fontFamily:fb,fontSize:14,color:C.muted}}>Subscribe to be notified when the first episode drops.</p>
            </div>}
          </div>
        </div>
        {!isMobile&&!isTablet&&<div>
          <div style={{background:C.accentBg,border:`1px solid ${C.accent}20`,borderRadius:10,padding:22,marginBottom:18}}>
            <h3 style={{fontFamily:fd,fontSize:19,fontWeight:700,color:C.text,margin:"0 0 6px"}}>Never Miss an Episode</h3>
            <p style={{fontFamily:fb,fontSize:14,color:C.muted,margin:"0 0 14px"}}>Get new episodes to your inbox.</p>
            <EmailCapture/>
          </div>
          <div style={{background:C.dark,borderRadius:10,padding:20}}>
            <h3 style={{fontFamily:fd,fontSize:17,fontWeight:700,color:C.darkText,margin:"0 0 14px"}}>Listen On</h3>
            {platforms.map(p=><div key={p.name} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:"1px solid rgba(255,255,255,.07)",cursor:"pointer"}}>
              <span style={{fontSize:18}}>{p.icon}</span>
              <span style={{fontFamily:fb,fontSize:14,color:"rgba(240,237,228,.7)"}}>{p.name}</span>
              <span style={{marginLeft:"auto",color:"rgba(240,237,228,.4)",fontFamily:fb,fontSize:12}}>→</span>
            </div>)}
          </div>
        </div>}
      </div>
      {(isMobile||isTablet)&&<div style={{marginTop:24,background:C.accentBg,borderRadius:10,padding:18}}>
        <h3 style={{fontFamily:fd,fontSize:17,fontWeight:700,color:C.text,margin:"0 0 6px"}}>Never Miss an Episode</h3>
        <EmailCapture/>
      </div>}
    </div>
  </div>;
}

/* ─── PRODUCTS LIST ──────────────────────────────────────── */
function ProductsPage({ products, nav, setProd }) {
  const {isMobile}=useResponsive();
  const active=products.filter(p=>p.active);
  return <div style={{background:C.bg}}>
    <div style={{maxWidth:1260,margin:"0 auto",padding:`${isMobile?36:56}px 16px`}}>
      <div style={{textAlign:"center",marginBottom:44}}>
        <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:8}}>COURSES & RESOURCES</div>
        <h1 style={{fontFamily:fd,fontSize:"clamp(28px,5vw,48px)",fontWeight:900,color:C.text,margin:"0 0 10px",letterSpacing:"-.025em"}}>Learn. Build. Earn.</h1>
        <p style={{fontFamily:fb,fontSize:16,color:C.muted,margin:0}}>Everything you need to build a profitable online presence.</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:18}}>
        {active.map(prod=><div key={prod.id} onClick={()=>{setProd(prod.id);nav("product");}}
          style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,overflow:"hidden",cursor:"pointer",display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",transition:"transform .2s,box-shadow .2s"}}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 28px rgba(0,0,0,.08)";}}
          onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
          <div style={{position:"relative"}}>
            <img src={prod.img} alt="" style={{width:"100%",height:isMobile?160:"100%",objectFit:"cover",minHeight:isMobile?0:190}}/>
            {prod.popular&&<div style={{position:"absolute",top:9,left:9,background:C.accent,color:"#fff",fontFamily:fb,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20}}>POPULAR</div>}
          </div>
          <div style={{padding:isMobile?16:20}}>
            <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:4}}>{prod.type}</div>
            <h3 style={{fontFamily:fd,fontSize:isMobile?17:19,fontWeight:700,color:C.text,margin:"0 0 5px",lineHeight:1.2}}>{prod.title}</h3>
            <p style={{fontFamily:fb,fontSize:12,color:C.muted,lineHeight:1.5,margin:"0 0 14px"}}>{prod.tagline}</p>
            <div style={{borderTop:`1px solid ${C.border}`,paddingTop:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontFamily:fd,fontSize:22,fontWeight:900,color:C.text}}>{fmtPrice(prod.price,prod.currency)}</span>
              <Btn size="sm">View →</Btn>
            </div>
          </div>
        </div>)}
      </div>
    </div>
  </div>;
}

/* ─── PRODUCT DETAIL ─────────────────────────────────────── */
function ProductDetail({ product, nav, notify }) {
  const {isMobile}=useResponsive();
  const [modal,setModal]=useState(false);
  const [tx,setTx]=useState(""); const [txEmail,setTxEmail]=useState("");
  const [done,setDone]=useState(false); const [copied,setCopied]=useState(false);
  if(!product) return null;
  const pd=fmtPrice(product.price,product.currency);
  const copy=()=>{navigator.clipboard?.writeText(product.wallet||"");setCopied(true);setTimeout(()=>setCopied(false),2200);};
  const submit=()=>{if(tx.length<8||!txEmail.includes("@")){notify("Fill in TX hash and email","error");return;}setDone(true);notify("Payment submitted! Access within 1 hour.");};
  return <div style={{background:C.bg}}>
    <div style={{maxWidth:1260,margin:"0 auto",padding:`${isMobile?32:48}px 16px`}}>
      <span onClick={()=>nav("products")} style={{display:"inline-flex",alignItems:"center",gap:6,fontFamily:fb,fontSize:14,color:C.muted,cursor:"pointer",marginBottom:24,fontWeight:600}}>← All Products</span>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1.2fr 1fr",gap:36,alignItems:"start"}}>
        <div>
          <img src={product.img} alt="" style={{width:"100%",borderRadius:12,marginBottom:22,height:isMobile?200:290,objectFit:"cover"}}/>
          <h2 style={{fontFamily:fd,fontSize:20,fontWeight:700,color:C.text,margin:"0 0 12px"}}>What's included:</h2>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {product.features.map((f,i)=><div key={i} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
              <span style={{color:C.success,fontWeight:800,fontSize:13,flexShrink:0,marginTop:2}}>✓</span>
              <span style={{fontFamily:fb,fontSize:13,color:C.text,lineHeight:1.4}}>{f}</span>
            </div>)}
          </div>
        </div>
        <div style={{position:isMobile?"static":"sticky",top:74}}>
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:isMobile?18:26,marginBottom:12}}>
            {product.popular&&<div style={{background:C.accentBg,color:C.accent,fontFamily:fb,fontSize:11,fontWeight:700,padding:"3px 12px",borderRadius:20,display:"inline-block",marginBottom:10}}>★ MOST POPULAR</div>}
            <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:4}}>{product.type}</div>
            <h1 style={{fontFamily:fd,fontSize:isMobile?22:26,fontWeight:900,color:C.text,margin:"0 0 8px",lineHeight:1.15}}>{product.title}</h1>
            <p style={{fontFamily:fb,fontSize:14,color:C.muted,lineHeight:1.65,margin:"0 0 16px"}}>{product.desc}</p>
            <div style={{fontFamily:fd,fontSize:36,fontWeight:900,color:C.text,marginBottom:16}}>{pd}</div>
            {product.payType==="crypto"?<Btn onClick={()=>setModal(true)} size="lg" full>💳 Pay with Crypto</Btn>:<Btn onClick={()=>window.open(product.externalLink,"_blank")} size="lg" full>Get Access →</Btn>}
            <p style={{fontFamily:fb,fontSize:12,color:C.muted,textAlign:"center",margin:"9px 0 0"}}>Secure · Instant access · 30-day guarantee</p>
          </div>
          <div style={{background:C.cardAlt,borderRadius:10,padding:16}}>
            <div style={{fontFamily:fb,fontSize:14,fontWeight:700,color:C.text,marginBottom:4}}>🔒 30-Day Guarantee</div>
            <p style={{fontFamily:fb,fontSize:13,color:C.muted,margin:0,lineHeight:1.65}}>Not satisfied? Email within 30 days for a full refund.</p>
          </div>
        </div>
      </div>
    </div>
    {modal&&<Modal title={`Pay ${pd} with Crypto`} onClose={()=>{setModal(false);setTx("");setTxEmail("");setDone(false);}}>
      {done?<div style={{textAlign:"center",padding:"12px 0"}}>
        <div style={{fontSize:40,marginBottom:10}}>🎉</div>
        <h3 style={{fontFamily:fd,fontSize:20,fontWeight:700,color:C.text,marginBottom:8}}>Payment Submitted!</h3>
        <p style={{fontFamily:fb,fontSize:14,color:C.muted,lineHeight:1.65,marginBottom:16}}>We'll email access within 1 hour.</p>
        <Btn onClick={()=>setModal(false)} full>Close</Btn>
      </div>:<>
        <div style={{background:C.cardAlt,borderRadius:8,padding:12,marginBottom:14,textAlign:"center"}}>
          <div style={{fontFamily:fd,fontSize:26,fontWeight:900,color:C.accent,marginBottom:3}}>{pd}</div>
          <div style={{fontFamily:fb,fontSize:11,color:C.muted}}>ETH, USDT, or USDC</div>
        </div>
        <div style={{marginBottom:12}}>
          <label style={{display:"block",fontFamily:fb,fontSize:11,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:5}}>Wallet Address</label>
          <div style={{background:C.cardAlt,border:`1px solid ${C.border}`,borderRadius:6,padding:"8px 11px",fontFamily:"monospace",fontSize:10,color:C.text,wordBreak:"break-all",display:"flex",justifyContent:"space-between",alignItems:"center",gap:7}}>
            <span style={{flex:1}}>{product.wallet}</span>
            <Btn onClick={copy} size="sm" variant="ghost">{copied?"✓":"📋"}</Btn>
          </div>
        </div>
        <div style={{textAlign:"center",marginBottom:12}}>
          <img src={`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${product.wallet}`} alt="QR" style={{borderRadius:5,border:`1px solid ${C.border}`}}/>
        </div>
        <Inp label="Transaction Hash (TX ID)" value={tx} onChange={e=>setTx(e.target.value)} placeholder="0x..."/>
        <Inp label="Your Email" type="email" value={txEmail} onChange={e=>setTxEmail(e.target.value)} placeholder="you@email.com"/>
        <Btn onClick={submit} size="lg" full>Submit Payment ✓</Btn>
      </>}
    </Modal>}
  </div>;
}

/* ─── ABOUT ──────────────────────────────────────────────── */
function AboutPage({ onSubscribe }) {
  const {isMobile}=useResponsive();
  return <div style={{background:C.bg}}>
    <div style={{maxWidth:900,margin:"0 auto",padding:`${isMobile?40:60}px 16px`}}>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"200px 1fr",gap:isMobile?28:48,alignItems:"start"}}>
        <div style={{textAlign:isMobile?"center":"left"}}>
          <div style={{width:isMobile?140:160,height:isMobile?140:160,borderRadius:"50%",overflow:"hidden",border:`4px solid ${C.accent}`,margin:isMobile?"0 auto 14px":"0 0 14px"}}>
            <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80" alt="Alias" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          </div>
          <h2 style={{fontFamily:fd,fontSize:20,fontWeight:900,color:C.text,margin:"0 0 4px"}}>Alias Jibril</h2>
          <p style={{fontFamily:fb,fontSize:13,color:C.accent,fontWeight:600,margin:"0 0 14px"}}>Creator · Coach · Podcaster</p>
          {["𝕏 Twitter","▶ YouTube","🎙 Podcast","📸 Instagram"].map(s=><div key={s} style={{fontFamily:fb,fontSize:13,color:C.muted,cursor:"pointer",marginBottom:8,padding:"6px 0",borderBottom:`1px solid ${C.border}`}}>{s} →</div>)}
        </div>
        <div>
          <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:8}}>MY STORY</div>
          <h1 style={{fontFamily:fd,fontSize:`clamp(24px,4vw,38px)`,fontWeight:900,color:C.text,margin:"0 0 20px",lineHeight:1.1}}>Building Online from Uganda to the World</h1>
          {["I started building online businesses from Kampala with nothing but a laptop and a determination to figure it out. The learning curve was steep, but every failure became a lesson.",
            "In 2021, I started writing and recording online with zero followers. Three months in: 200 subscribers. By month nine: my first $1,000 from a $27 PDF I wrote in one afternoon.",
            "Today, this website, newsletter, and podcast help thousands of beginners go from zero to their first dollar online — without a big following, without going viral.",
            "Everything I share comes from what actually worked for me. No theory. No fluff. Real systems for real results."].map((p,i)=><p key={i} style={{fontFamily:fb,fontSize:isMobile?14:16,lineHeight:1.82,color:C.text,marginBottom:16}}>{p}</p>)}
          <div style={{background:C.accentBg,borderRadius:10,padding:20,marginTop:20}}>
            <h3 style={{fontFamily:fd,fontSize:18,fontWeight:700,color:C.text,margin:"0 0 6px"}}>Ready to start your story?</h3>
            <p style={{fontFamily:fb,fontSize:14,color:C.muted,margin:"0 0 12px"}}>Get the free Creator Fast-Track Bundle when you subscribe.</p>
            <EmailCapture/>
          </div>
        </div>
      </div>
    </div>
  </div>;
}

/* ─── RESOURCES ──────────────────────────────────────────── */
function ResourcesPage({ resources }) {
  const {isMobile,isTablet}=useResponsive();
  const cols=isMobile?"1fr":isTablet?"1fr 1fr":"repeat(3,1fr)";
  return <div style={{maxWidth:900,margin:"0 auto",padding:`${isMobile?36:56}px 16px`}}>
    <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:8}}>TOOLS I USE & RECOMMEND</div>
    <h1 style={{fontFamily:fd,fontSize:`clamp(24px,5vw,40px)`,fontWeight:900,color:C.text,margin:"0 0 8px",letterSpacing:"-.025em"}}>Resources & Recommendations</h1>
    <p style={{fontFamily:fb,fontSize:15,color:C.muted,margin:"0 0 36px"}}>Every tool here is something I personally use. Affiliate links are marked.</p>
    {resources.map(group=><div key={group.id} style={{marginBottom:32}}>
      <h2 style={{fontFamily:fd,fontSize:20,fontWeight:700,color:C.text,margin:"0 0 12px",paddingBottom:10,borderBottom:`2px solid ${C.accent}`}}>{group.cat}</h2>
      <div style={{display:"grid",gridTemplateColumns:cols,gap:12}}>
        {group.items.map(item=><a key={item.id} href={item.affiliateLink||"#"} target="_blank" rel="noopener noreferrer"
          style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:14,cursor:"pointer",transition:"border-color .15s",display:"block",textDecoration:"none"}}
          onMouseEnter={e=>e.currentTarget.style.borderColor=C.accent} onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
            <div style={{fontFamily:fb,fontSize:14,fontWeight:700,color:C.text}}>{item.name}</div>
            {item.badge&&<Tag color={item.badge==="Affiliate"?"orange":item.badge==="Recommended"?"green":""}>{item.badge}</Tag>}
          </div>
          <p style={{fontFamily:fb,fontSize:12,color:C.muted,margin:"0 0 8px",lineHeight:1.5}}>{item.desc}</p>
          <span style={{fontFamily:fb,fontSize:12,color:C.accent,fontWeight:600}}>Visit →</span>
        </a>)}
      </div>
    </div>)}
  </div>;
}

/* ─── ADMIN LOGIN ────────────────────────────────────────── */
function AdminLogin({ onLogin, notify }) {
  const [pw,setPw]=useState(""); const [err,setErr]=useState("");
  const go=()=>{if(pw==="alias123"){onLogin();}else{setErr("Wrong password. Demo: alias123");notify("Login failed","error");}};
  return <div style={{minHeight:"calc(100vh - 58px)",display:"flex",alignItems:"center",justifyContent:"center",background:C.dark,padding:16}}>
    <div style={{background:C.darkCard,border:"1px solid rgba(255,255,255,.08)",borderRadius:12,padding:"32px 24px",width:"100%",maxWidth:360}}>
      <div style={{textAlign:"center",marginBottom:24}}>
        <div style={{fontSize:32,marginBottom:8}}>⚡</div>
        <div style={{fontFamily:fd,fontSize:22,fontWeight:900,color:C.darkText,marginBottom:6}}>Admin — Alias Jibril</div>
        <p style={{fontFamily:fb,fontSize:12,color:"rgba(240,237,228,.38)",margin:0}}>Demo password: <strong style={{color:C.accent}}>alias123</strong></p>
      </div>
      <Inp label="Password" type="password" value={pw} onChange={e=>{setPw(e.target.value);setErr("");}} placeholder="••••••••"/>
      {err&&<div style={{fontFamily:fb,fontSize:12,color:C.error,marginBottom:12,background:C.errorBg,padding:"8px 12px",borderRadius:6}}>{err}</div>}
      <Btn onClick={go} size="lg" full>Sign In →</Btn>
    </div>
  </div>;
}

/* ─── ADMIN DASHBOARD ────────────────────────────────────── */
function AdminDash({ posts, products, podcasts, subscribers, nav }) {
  const {isMobile}=useResponsive();
  const maxV=Math.max(...CHART_D);
  return <div style={{padding:"20px 16px",maxWidth:1260,margin:"0 auto"}}>
    <h1 style={{fontFamily:fd,fontSize:26,fontWeight:900,color:C.dark,margin:"0 0 2px"}}>Welcome back, Alias 👋</h1>
    <p style={{fontFamily:fb,fontSize:13,color:C.muted,margin:"0 0 20px"}}>Here's your platform at a glance.</p>
    <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr 1fr":"repeat(4,1fr)",gap:10,marginBottom:14}}>
      {[["Subscribers",subscribers.length,"↑ 12.3% this month","📧"],["Published Posts",posts.filter(p=>p.published).length,"+2 this month","📝"],["Active Products",products.filter(p=>p.active).length,"In store","📦"],["Podcast Episodes",podcasts.filter(p=>p.published).length,"Published","🎙️"]]
        .map(([l,v,c,icon])=><div key={l} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:"14px 16px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:7}}>
            <span style={{fontFamily:fb,fontSize:10,fontWeight:700,color:C.muted,letterSpacing:"0.06em",textTransform:"uppercase",lineHeight:1.4}}>{l}</span>
            <span style={{fontSize:15}}>{icon}</span>
          </div>
          <div style={{fontFamily:fd,fontSize:24,fontWeight:900,color:C.text,marginBottom:3}}>{v}</div>
          <div style={{fontFamily:fb,fontSize:11,color:C.success,fontWeight:600}}>{c}</div>
        </div>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr 1fr":"repeat(5,1fr)",gap:9,marginBottom:16}}>
      {[["📝 New Post","admin-editor"],["📦 Products","admin-products"],["🎙️ Podcasts","admin-podcasts"],["🔗 Resources","admin-resources"],["👥 Subscribers","admin-subs"]]
        .map(([l,p])=><div key={l} onClick={()=>nav(p)} style={{background:C.card,border:`1.5px dashed ${C.border}`,borderRadius:9,padding:"12px 10px",cursor:"pointer",textAlign:"center",transition:"all .15s"}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor=C.accent;e.currentTarget.style.background=C.accentBg;}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.background=C.card;}}>
          <div style={{fontFamily:fb,fontSize:12,fontWeight:700,color:C.text}}>{l}</div>
        </div>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"5fr 3fr",gap:12}}>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:18}}>
        <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.muted,letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:3}}>SUBSCRIBER GROWTH</div>
        <div style={{fontFamily:fd,fontSize:22,fontWeight:900,color:C.text}}>{subscribers.length.toLocaleString()}</div>
        <div style={{fontFamily:fb,fontSize:11,color:C.success,marginBottom:12}}>↑ +12.3% from last month</div>
        <div style={{display:"flex",alignItems:"flex-end",gap:5,height:72}}>
          {CHART_D.map((v,i)=><div key={i} style={{flex:1,background:i===CHART_D.length-1?C.accent:C.accentBg,borderRadius:"3px 3px 0 0",height:`${(v/maxV)*100}%`,transition:"height .4s"}}/>)}
        </div>
        <div style={{display:"flex",gap:5,marginTop:5}}>
          {CHART_M.map(m=><span key={m} style={{flex:1,fontFamily:fb,fontSize:8,color:C.muted,textAlign:"center"}}>{m}</span>)}
        </div>
      </div>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:18}}>
        <div style={{fontFamily:fb,fontSize:11,fontWeight:700,color:C.muted,letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:11}}>RECENT SUBSCRIBERS</div>
        {subscribers.slice(0,5).map(s=><div key={s.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:`1px solid ${C.border}`}}>
          <div><div style={{fontFamily:fb,fontSize:12,fontWeight:600,color:C.text}}>{s.name}</div><div style={{fontFamily:fb,fontSize:10,color:C.muted}}>{s.source}</div></div>
          <div style={{fontFamily:fb,fontSize:10,color:C.muted}}>{s.date.slice(0,6)}</div>
        </div>)}
      </div>
    </div>
  </div>;
}

/* ─── ADMIN POSTS ────────────────────────────────────────── */
function AdminPosts({ posts, setPosts, nav, setEditId, notify }) {
  const del=(id)=>{if(!window.confirm("Delete this post?"))return;setPosts(p=>p.filter(x=>x.id!==id));notify("Deleted","success");};
  const toggle=(id)=>{setPosts(p=>p.map(x=>x.id===id?{...x,published:!x.published}:x));notify("Status updated","success");};
  return <div style={{padding:"20px 16px",maxWidth:1260,margin:"0 auto"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18,flexWrap:"wrap",gap:10}}>
      <div><h1 style={{fontFamily:fd,fontSize:24,fontWeight:900,color:C.dark,margin:"0 0 2px"}}>Blog Posts</h1>
        <p style={{fontFamily:fb,fontSize:12,color:C.muted,margin:0}}>{posts.length} total · {posts.filter(p=>p.published).length} published</p></div>
      <Btn onClick={()=>{setEditId(null);nav("admin-editor");}}>+ New Post</Btn>
    </div>
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,overflow:"hidden"}}>
      {posts.map(post=><div key={post.id} style={{padding:"13px 16px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
        <div style={{flex:1,minWidth:180}}>
          <div style={{fontFamily:fb,fontSize:13,fontWeight:600,color:C.text,lineHeight:1.3,marginBottom:2}}>{post.title}</div>
          <div style={{display:"flex",gap:7,alignItems:"center",flexWrap:"wrap"}}><Tag>{post.category}</Tag><span style={{fontFamily:fb,fontSize:11,color:C.muted}}>{post.date}</span></div>
        </div>
        <span onClick={()=>toggle(post.id)} style={{fontFamily:fb,fontSize:11,fontWeight:600,padding:"3px 10px",borderRadius:20,cursor:"pointer",display:"inline-block",background:post.published?C.successBg:C.cardAlt,color:post.published?C.success:C.muted,flexShrink:0}}>
          {post.published?"Published":"Draft"}
        </span>
        <div style={{display:"flex",gap:5,flexShrink:0}}>
          <Btn onClick={()=>{setEditId(post.id);nav("admin-editor");}} size="sm" variant="ghost">Edit</Btn>
          <Btn onClick={()=>del(post.id)} size="sm" variant="danger">🗑</Btn>
        </div>
      </div>)}
    </div>
  </div>;
}

/* ─── ADMIN POST EDITOR ──────────────────────────────────── */
function AdminEditor({ posts, setPosts, nav, editId, setEditId, notify, subsCount }) {
  const ex=editId?posts.find(p=>p.id===editId):null;
  const [title,setTitle]=useState(ex?.title||"");
  const [excerpt,setExcerpt]=useState(ex?.excerpt||"");
  const [content,setContent]=useState(ex?.content||"");
  const [cat,setCat]=useState(ex?.category||"Growth");
  const [img,setImg]=useState(ex?.img||"");
  const [saved,setSaved]=useState(false);
  const save=(pub)=>{
    if(!title.trim()){notify("Title required","error");return;}
    const today=new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
    if(ex){setPosts(p=>p.map(x=>x.id===editId?{...x,title,excerpt,content,category:cat,img:img||x.img,published:pub}:x));}
    else{setPosts(p=>[{id:Date.now(),title,excerpt:excerpt||title,content:content||"Content here.",category:cat,img:img||"https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",tags:[cat.toLowerCase()],date:today,readTime:"5 min",featured:false,published:pub,slug:title.toLowerCase().replace(/\s+/g,"-")},...p]);}
    setSaved(true);
    notify(pub?`Published! Newsletter sent to ${subsCount} subscribers 📧`:"Draft saved ✓","success");
    setTimeout(()=>{setEditId(null);nav("admin-posts");},1200);
  };
  return <div style={{padding:"20px 16px",maxWidth:920,margin:"0 auto"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:10}}>
      <h1 style={{fontFamily:fd,fontSize:22,fontWeight:900,color:C.dark,margin:0}}>{ex?"Edit Post":"New Post"}</h1>
      <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
        <Btn onClick={()=>{setEditId(null);nav("admin-posts");}} variant="ghost">Cancel</Btn>
        <Btn onClick={()=>save(false)} variant="outline" disabled={saved}>Save Draft</Btn>
        <Btn onClick={()=>save(true)} disabled={saved}>{saved?"Published ✓":"Publish + Newsletter"}</Btn>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
      <div>
        <Inp label="Post Title *" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Write a compelling headline..."/>
        <Inp label="Excerpt" value={excerpt} onChange={e=>setExcerpt(e.target.value)} placeholder="2-3 sentence summary..." multiline rows={3}/>
        <div style={{marginBottom:14}}>
          <label style={{display:"block",fontFamily:fb,fontSize:12,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:6}}>Content</label>
          <textarea value={content} onChange={e=>setContent(e.target.value)} rows={12} placeholder={"Write your post content here...\n\nDouble line break = new paragraph."}
            style={{fontFamily:fb,fontSize:15,lineHeight:1.75,padding:"14px",border:`1.5px solid ${C.border}`,borderRadius:6,outline:"none",width:"100%",boxSizing:"border-box",resize:"vertical",color:C.text,background:C.card}}/>
        </div>
      </div>
      <div>
        <Sel label="Category" value={cat} onChange={e=>setCat(e.target.value)} options={CATS.filter(c=>c!=="All")}/>
        <Inp label="Featured Image URL" value={img} onChange={e=>setImg(e.target.value)} placeholder="https://images.unsplash.com/..."/>
        {img&&<img src={img} alt="" style={{width:"100%",borderRadius:5,height:100,objectFit:"cover",marginBottom:14}} onError={e=>e.target.style.display="none"}/>}
        <div style={{background:C.accentBg,border:`1px solid ${C.accent}20`,borderRadius:8,padding:13}}>
          <div style={{fontFamily:fb,fontSize:12,fontWeight:700,color:C.accent,marginBottom:4}}>📧 Auto Newsletter</div>
          <p style={{fontFamily:fb,fontSize:12,color:C.muted,margin:0,lineHeight:1.65}}>Publish emails all <strong>{subsCount}</strong> subscribers automatically.</p>
        </div>
      </div>
    </div>
  </div>;
}

/* ─── ADMIN PODCASTS ─────────────────────────────────────── */
function AdminPodcasts({ podcasts, setPodcasts, notify }) {
  const {isMobile}=useResponsive();
  const blank=()=>({title:"",ep:String(podcasts.length+1),season:"1",desc:"",audio:"",audioFile:null,cover:"",coverFile:null,duration:"",date:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),tags:"",published:true});
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState(blank());
  const audioRef=useRef(); const coverRef=useRef();
  const setF=(k,v)=>setForm(f=>({...f,[k]:v}));

  const handleAudio=e=>{const file=e.target.files?.[0];if(!file)return;const url=URL.createObjectURL(file);setForm(f=>({...f,audio:url,audioFile:file}));};
  const handleCover=e=>{const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=ev=>setForm(f=>({...f,cover:ev.target.result,coverFile:file}));reader.readAsDataURL(file);};

  const save=()=>{
    if(!form.title.trim()){notify("Title required","error");return;}
    const tags=form.tags.split(",").map(t=>t.trim()).filter(Boolean);
    const ep={...form,ep:Number(form.ep)||1,season:Number(form.season)||1,tags};
    if(modal==="new"){setPodcasts(p=>[{...ep,id:Date.now()},...p]);notify("Episode added! 🎙️","success");}
    else{setPodcasts(p=>p.map(x=>x.id===modal?{...ep,id:modal}:x));notify("Episode updated ✓","success");}
    setModal(null);
  };

  const del=id=>{if(!window.confirm("Delete this episode?"))return;setPodcasts(p=>p.filter(x=>x.id!==id));notify("Deleted","success");};
  const toggle=id=>{setPodcasts(p=>p.map(x=>x.id===id?{...x,published:!x.published}:x));notify("Status updated","success");};

  return <div style={{padding:"20px 16px",maxWidth:1260,margin:"0 auto"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18,flexWrap:"wrap",gap:10}}>
      <div><h1 style={{fontFamily:fd,fontSize:24,fontWeight:900,color:C.dark,margin:"0 0 2px"}}>🎙️ Podcast Episodes</h1>
        <p style={{fontFamily:fb,fontSize:12,color:C.muted,margin:0}}>{podcasts.length} total · {podcasts.filter(p=>p.published).length} published</p></div>
      <Btn onClick={()=>{setForm(blank());setModal("new");}}>+ Upload Episode</Btn>
    </div>

    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      {podcasts.map(ep=><div key={ep.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden",display:"flex",gap:0,opacity:ep.published?1:.65}}>
        <div style={{position:"relative",flexShrink:0,width:isMobile?80:110}}>
          <img src={ep.cover||"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200"} alt="" style={{width:"100%",height:"100%",objectFit:"cover",minHeight:isMobile?80:110}}/>
          {!ep.published&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.45)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontFamily:fb,fontSize:9,fontWeight:700,color:"#fff",background:"rgba(0,0,0,.5)",padding:"2px 6px",borderRadius:4}}>DRAFT</span></div>}
        </div>
        <div style={{flex:1,padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10,flexWrap:"wrap",minWidth:0}}>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontFamily:fb,fontSize:11,color:C.muted,marginBottom:3}}>S{ep.season} E{ep.ep} · {ep.duration} · {ep.date}</div>
            <h3 style={{fontFamily:fd,fontSize:isMobile?14:16,fontWeight:700,color:C.text,margin:"0 0 4px",lineHeight:1.25}}>{ep.title}</h3>
            <p style={{fontFamily:fb,fontSize:12,color:C.muted,lineHeight:1.5,margin:"0 0 8px",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{ep.desc}</p>
            {ep.audio&&<AudioPlayer src={ep.audio} title={ep.title} compact/>}
          </div>
          <div style={{display:"flex",gap:5,flexDirection:"column",flexShrink:0,alignItems:"flex-end"}}>
            <Tag color={ep.published?"green":""}>{ep.published?"Live":"Draft"}</Tag>
            <div style={{display:"flex",gap:4,marginTop:4}}>
              <Btn onClick={()=>toggle(ep.id)} size="sm" variant="ghost">{ep.published?"Hide":"Show"}</Btn>
              <Btn onClick={()=>{setForm({...ep,audioFile:null,coverFile:null,tags:(ep.tags||[]).join(", ")});setModal(ep.id);}} size="sm" variant="outline">Edit</Btn>
              <Btn onClick={()=>del(ep.id)} size="sm" variant="danger">🗑</Btn>
            </div>
          </div>
        </div>
      </div>)}
      {!podcasts.length&&<div style={{background:C.card,border:`2px dashed ${C.border}`,borderRadius:10,padding:40,textAlign:"center"}}>
        <div style={{fontSize:40,marginBottom:10}}>🎙️</div>
        <h3 style={{fontFamily:fd,fontSize:18,fontWeight:700,color:C.text,marginBottom:6}}>No episodes yet</h3>
        <Btn onClick={()=>{setForm(blank());setModal("new");}}>+ Upload First Episode</Btn>
      </div>}
    </div>

    {modal&&<Modal title={modal==="new"?"Upload New Episode":"Edit Episode"} onClose={()=>setModal(null)} wide>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:16}}>
        <div>
          <Inp label="Episode Title *" value={form.title} onChange={e=>setF("title",e.target.value)} placeholder="How I Built My First Online Business..."/>
          <Inp label="Description" value={form.desc} onChange={e=>setF("desc",e.target.value)} placeholder="What this episode covers..." multiline rows={4}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <Inp label="Episode #" value={form.ep} onChange={e=>setF("ep",e.target.value)} placeholder="1" type="number"/>
            <Inp label="Season #" value={form.season} onChange={e=>setF("season",e.target.value)} placeholder="1" type="number"/>
          </div>
          <Inp label="Duration (e.g. 42:15)" value={form.duration} onChange={e=>setF("duration",e.target.value)} placeholder="42:15"/>
          <Inp label="Tags (comma separated)" value={form.tags} onChange={e=>setF("tags",e.target.value)} placeholder="growth, email, beginners"/>
        </div>
        <div>
          {/* Audio */}
          <div style={{marginBottom:16}}>
            <label style={{display:"block",fontFamily:fb,fontSize:12,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:7}}>Audio File *</label>
            <div style={{border:`2px dashed ${form.audio?C.accent:C.border}`,borderRadius:8,padding:"14px",textAlign:"center",background:form.audio?C.accentBg:C.cardAlt,cursor:"pointer",marginBottom:8}} onClick={()=>audioRef.current?.click()}>
              {form.audioFile?<div style={{fontFamily:fb,fontSize:13,color:C.success,fontWeight:600}}>✓ {form.audioFile.name}</div>
                :<div><div style={{fontSize:24,marginBottom:4}}>🎵</div><div style={{fontFamily:fb,fontSize:12,color:C.muted}}>Click to upload MP3/WAV/M4A</div><div style={{fontFamily:fb,fontSize:11,color:C.muted,marginTop:2}}>Or paste URL below</div></div>}
              <input ref={audioRef} type="file" accept="audio/*" onChange={handleAudio} style={{display:"none"}}/>
            </div>
            <input value={form.audioFile?"":form.audio} onChange={e=>setF("audio",e.target.value)} placeholder="Or paste audio URL: https://..."
              style={{fontFamily:fb,fontSize:13,padding:"9px 12px",border:`1.5px solid ${C.border}`,borderRadius:6,width:"100%",outline:"none",background:C.card,color:C.text,boxSizing:"border-box"}}/>
            {form.audio&&<div style={{marginTop:8}}><AudioPlayer src={form.audio} title={form.title||"Preview"} compact/></div>}
          </div>
          {/* Cover */}
          <div style={{marginBottom:14}}>
            <label style={{display:"block",fontFamily:fb,fontSize:12,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:7}}>Cover Image</label>
            <div style={{border:`2px dashed ${C.border}`,borderRadius:8,padding:"12px",textAlign:"center",background:C.cardAlt,cursor:"pointer"}} onClick={()=>coverRef.current?.click()}>
              {form.cover?<img src={form.cover} alt="" style={{width:"100%",height:100,objectFit:"cover",borderRadius:5}}/>
                :<div><div style={{fontSize:22,marginBottom:4}}>🖼️</div><div style={{fontFamily:fb,fontSize:12,color:C.muted}}>Upload cover art</div></div>}
              <input ref={coverRef} type="file" accept="image/*" onChange={handleCover} style={{display:"none"}}/>
            </div>
            <input value={typeof form.cover==="string"&&!form.cover.startsWith("data:")?form.cover:""} onChange={e=>setF("cover",e.target.value)} placeholder="Or paste image URL..."
              style={{fontFamily:fb,fontSize:13,padding:"9px 12px",border:`1.5px solid ${C.border}`,borderRadius:6,width:"100%",outline:"none",background:C.card,color:C.text,boxSizing:"border-box",marginTop:8}}/>
          </div>
          <label style={{display:"flex",alignItems:"center",gap:9,cursor:"pointer",fontFamily:fb,fontSize:14,color:C.text}}>
            <input type="checkbox" checked={form.published} onChange={e=>setF("published",e.target.checked)} style={{width:16,height:16,cursor:"pointer",accentColor:C.accent}}/>
            Publish immediately (visible on site)
          </label>
        </div>
      </div>
      <div style={{borderTop:`1px solid ${C.border}`,paddingTop:16,marginTop:10,display:"flex",justifyContent:"flex-end",gap:10}}>
        <Btn onClick={()=>setModal(null)} variant="ghost">Cancel</Btn>
        <Btn onClick={save}>{modal==="new"?"Upload Episode":"Save Changes"}</Btn>
      </div>
    </Modal>}
  </div>;
}

/* ─── ADMIN PRODUCTS ─────────────────────────────────────── */
function AdminProducts({ products, setProducts, notify }) {
  const {isMobile}=useResponsive();
  const blank=()=>({title:"",type:"Course",price:"",currency:"USD",tagline:"",desc:"",img:"",imgFile:null,popular:false,active:true,payType:"external",wallet:"",externalLink:"",features:["","",""]});
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState(blank());
  const fileRef=useRef();
  const setF=(k,v)=>setForm(f=>({...f,[k]:v}));
  const setFeat=(i,v)=>setForm(f=>{const fs=[...f.features];fs[i]=v;return{...f,features:fs};});
  const handleImg=e=>{const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=ev=>setForm(f=>({...f,img:ev.target.result,imgFile:file}));reader.readAsDataURL(file);};
  const save=()=>{
    if(!form.title||!form.price){notify("Title and price required","error");return;}
    const features=form.features.filter(f=>f.trim());
    if(modal==="new"){setProducts(p=>[...p,{...form,id:Date.now(),features}]);notify("Product created! 🎉","success");}
    else{setProducts(p=>p.map(x=>x.id===modal?{...form,id:modal,features}:x));notify("Product updated ✓","success");}
    setModal(null);
  };
  const del=id=>{if(!window.confirm("Delete?"))return;setProducts(p=>p.filter(x=>x.id!==id));notify("Deleted","success");};
  const toggleActive=id=>{setProducts(p=>p.map(x=>x.id===id?{...x,active:!x.active}:x));notify("Updated","success");};
  return <div style={{padding:"20px 16px",maxWidth:1260,margin:"0 auto"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18,flexWrap:"wrap",gap:10}}>
      <div><h1 style={{fontFamily:fd,fontSize:24,fontWeight:900,color:C.dark,margin:"0 0 2px"}}>Products</h1>
        <p style={{fontFamily:fb,fontSize:12,color:C.muted,margin:0}}>{products.length} total · {products.filter(p=>p.active).length} active</p></div>
      <Btn onClick={()=>{setForm(blank());setModal("new");}}>+ Add Product</Btn>
    </div>
    <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:12}}>
      {products.map(prod=><div key={prod.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden",opacity:prod.active?1:.6,display:"flex"}}>
        <div style={{position:"relative",width:isMobile?80:110,flexShrink:0}}>
          <img src={prod.img} alt="" style={{width:"100%",height:"100%",objectFit:"cover",minHeight:100}}/>
          {!prod.active&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.4)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontFamily:fb,fontSize:9,fontWeight:700,color:"#fff",background:"rgba(0,0,0,.5)",padding:"2px 6px",borderRadius:4}}>HIDDEN</span></div>}
        </div>
        <div style={{flex:1,padding:"12px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,marginBottom:4}}>
            <div style={{fontFamily:fb,fontSize:13,fontWeight:700,color:C.text}}>{prod.title}</div>
            <Tag color={prod.active?"green":""}>{prod.active?"Active":"Hidden"}</Tag>
          </div>
          <div style={{fontFamily:fd,fontSize:16,fontWeight:700,color:C.text,marginBottom:8}}>{fmtPrice(prod.price,prod.currency)}</div>
          <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
            <Btn onClick={()=>toggleActive(prod.id)} size="sm" variant="ghost">{prod.active?"Hide":"Show"}</Btn>
            <Btn onClick={()=>{setForm({...prod,imgFile:null,features:[...prod.features]});setModal(prod.id);}} size="sm" variant="outline">Edit</Btn>
            <Btn onClick={()=>del(prod.id)} size="sm" variant="danger">🗑</Btn>
          </div>
        </div>
      </div>)}
    </div>
    {modal&&<Modal title={modal==="new"?"Add New Product":"Edit Product"} onClose={()=>setModal(null)} wide>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:16}}>
        <div>
          <Inp label="Product Title *" value={form.title} onChange={e=>setF("title",e.target.value)} placeholder="Email List Blueprint..."/>
          <Inp label="Tagline" value={form.tagline} onChange={e=>setF("tagline",e.target.value)} placeholder="One-line description..."/>
          <Inp label="Full Description" value={form.desc} onChange={e=>setF("desc",e.target.value)} placeholder="Detailed description..." multiline rows={3}/>
          <div style={{marginBottom:14}}>
            <label style={{display:"block",fontFamily:fb,fontSize:12,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:6}}>Features / What's Included</label>
            {form.features.map((feat,i)=><div key={i} style={{display:"flex",gap:6,marginBottom:7,alignItems:"center"}}>
              <input value={feat} onChange={e=>setFeat(i,e.target.value)} placeholder={`Feature ${i+1}`}
                style={{fontFamily:fb,fontSize:13,padding:"8px 11px",border:`1.5px solid ${C.border}`,borderRadius:5,flex:1,outline:"none",background:C.card,color:C.text}}/>
              <span onClick={()=>setForm(f=>({...f,features:f.features.filter((_,j)=>j!==i)}))} style={{cursor:"pointer",color:C.error,fontWeight:700,fontSize:16}}>✕</span>
            </div>)}
            <Btn onClick={()=>setForm(f=>({...f,features:[...f.features,""]}))} size="sm" variant="ghost">+ Add Feature</Btn>
          </div>
        </div>
        <div>
          <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:10}}>
            <Inp label="Price *" value={form.price} onChange={e=>setF("price",e.target.value.replace(/[^0-9.]/g,""))} placeholder="97"/>
            <Sel label="Currency" value={form.currency} onChange={e=>setF("currency",e.target.value)} options={CURRENCIES}/>
          </div>
          <Sel label="Type" value={form.type} onChange={e=>setF("type",e.target.value)} options={PROD_TYPES}/>
          <Sel label="Payment" value={form.payType} onChange={e=>setF("payType",e.target.value)} options={[{v:"external",l:"External Link (Gumroad etc.)"},{v:"crypto",l:"Crypto Wallet"}]}/>
          {form.payType==="crypto"&&<Inp label="Wallet Address" value={form.wallet} onChange={e=>setF("wallet",e.target.value)} placeholder="0x..."/>}
          {form.payType==="external"&&<Inp label="Checkout Link" value={form.externalLink} onChange={e=>setF("externalLink",e.target.value)} placeholder="https://gumroad.com/l/..."/>}
          <div style={{marginBottom:14}}>
            <label style={{display:"block",fontFamily:fb,fontSize:12,fontWeight:700,color:C.muted,letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:7}}>Product Image</label>
            <div style={{border:`2px dashed ${C.border}`,borderRadius:8,padding:"12px",textAlign:"center",background:C.cardAlt,cursor:"pointer"}} onClick={()=>fileRef.current?.click()}>
              {form.img?<img src={form.img} alt="" style={{width:"100%",height:90,objectFit:"cover",borderRadius:5}}/>:<div><div style={{fontSize:22,marginBottom:4}}>🖼️</div><div style={{fontFamily:fb,fontSize:12,color:C.muted}}>Click to upload</div></div>}
              <input ref={fileRef} type="file" accept="image/*" onChange={handleImg} style={{display:"none"}}/>
            </div>
            <input value={typeof form.img==="string"&&!form.img.startsWith("data:")?form.img:""} onChange={e=>setF("img",e.target.value)} placeholder="Or paste image URL..."
              style={{fontFamily:fb,fontSize:13,padding:"8px 12px",border:`1.5px solid ${C.border}`,borderRadius:5,width:"100%",outline:"none",background:C.card,color:C.text,boxSizing:"border-box",marginTop:8}}/>
          </div>
          <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
            <label style={{display:"flex",alignItems:"center",gap:7,cursor:"pointer",fontFamily:fb,fontSize:13,color:C.text}}>
              <input type="checkbox" checked={form.popular} onChange={e=>setF("popular",e.target.checked)} style={{width:15,height:15,cursor:"pointer",accentColor:C.accent}}/>★ Popular
            </label>
            <label style={{display:"flex",alignItems:"center",gap:7,cursor:"pointer",fontFamily:fb,fontSize:13,color:C.text}}>
              <input type="checkbox" checked={form.active} onChange={e=>setF("active",e.target.checked)} style={{width:15,height:15,cursor:"pointer",accentColor:C.accent}}/>Visible
            </label>
          </div>
        </div>
      </div>
      <div style={{borderTop:`1px solid ${C.border}`,paddingTop:14,marginTop:10,display:"flex",justifyContent:"flex-end",gap:10}}>
        <Btn onClick={()=>setModal(null)} variant="ghost">Cancel</Btn>
        <Btn onClick={save}>{modal==="new"?"Create Product":"Save Changes"}</Btn>
      </div>
    </Modal>}
  </div>;
}

/* ─── ADMIN RESOURCES ────────────────────────────────────── */
function AdminResources({ resources, setResources, notify }) {
  const [catModal,setCatModal]=useState(null);
  const [itemModal,setItemModal]=useState(null);
  const [catForm,setCatForm]=useState({cat:""});
  const [iF,setIF]=useState({name:"",desc:"",affiliateLink:"",badge:""});
  const saveCat=()=>{if(!catForm.cat.trim()){notify("Name required","error");return;}if(catModal==="new"){setResources(r=>[...r,{id:Date.now(),cat:catForm.cat,items:[]}]);notify("Category added","success");}else{setResources(r=>r.map(g=>g.id===catModal?{...g,cat:catForm.cat}:g));notify("Updated","success");}setCatModal(null);};
  const delCat=id=>{if(!window.confirm("Delete this entire category?"))return;setResources(r=>r.filter(g=>g.id!==id));notify("Deleted","success");};
  const saveItem=()=>{if(!iF.name.trim()){notify("Name required","error");return;}const {catId,itemId}=itemModal;if(itemId==="new"){setResources(r=>r.map(g=>g.id===catId?{...g,items:[...g.items,{id:Date.now(),...iF}]}:g));notify("Added","success");}else{setResources(r=>r.map(g=>g.id===catId?{...g,items:g.items.map(i=>i.id===itemId?{...i,...iF}:i)}:g));notify("Updated","success");}setItemModal(null);};
  const delItem=(catId,itemId)=>{setResources(r=>r.map(g=>g.id===catId?{...g,items:g.items.filter(i=>i.id!==itemId)}:g));notify("Removed","success");};
  return <div style={{padding:"20px 16px",maxWidth:1260,margin:"0 auto"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18,flexWrap:"wrap",gap:10}}>
      <div><h1 style={{fontFamily:fd,fontSize:24,fontWeight:900,color:C.dark,margin:"0 0 2px"}}>Resources Editor</h1>
        <p style={{fontFamily:fb,fontSize:12,color:C.muted,margin:0}}>Manage categories and affiliate links.</p></div>
      <Btn onClick={()=>{setCatForm({cat:""});setCatModal("new");}}>+ Add Category</Btn>
    </div>
    {resources.map(group=><div key={group.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,marginBottom:14,overflow:"hidden"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 16px",borderBottom:`1px solid ${C.border}`,background:C.cardAlt,flexWrap:"wrap",gap:8}}>
        <span style={{fontFamily:fb,fontSize:14,fontWeight:700,color:C.text}}>{group.cat}</span>
        <div style={{display:"flex",gap:6}}>
          <Btn onClick={()=>{setIF({name:"",desc:"",affiliateLink:"",badge:""});setItemModal({catId:group.id,itemId:"new"});}} size="sm" variant="outline">+ Add</Btn>
          <Btn onClick={()=>{setCatForm({cat:group.cat});setCatModal(group.id);}} size="sm" variant="ghost">✏️</Btn>
          <Btn onClick={()=>delCat(group.id)} size="sm" variant="danger">🗑</Btn>
        </div>
      </div>
      {group.items.map(item=><div key={item.id} style={{padding:"11px 16px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
        <div style={{flex:1,minWidth:180}}>
          <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:3}}>
            <span style={{fontFamily:fb,fontSize:13,fontWeight:700,color:C.text}}>{item.name}</span>
            {item.badge&&<Tag color={item.badge==="Affiliate"?"orange":item.badge==="Recommended"?"green":""}>{item.badge}</Tag>}
          </div>
          <div style={{fontFamily:fb,fontSize:12,color:C.muted,marginBottom:3}}>{item.desc}</div>
          {item.affiliateLink&&<a href={item.affiliateLink} target="_blank" rel="noopener noreferrer" style={{fontFamily:"monospace",fontSize:10,color:C.accent,background:C.accentBg,padding:"2px 7px",borderRadius:4,textDecoration:"none",display:"inline-block",maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.affiliateLink}</a>}
        </div>
        <div style={{display:"flex",gap:5,flexShrink:0}}>
          <Btn onClick={()=>{setIF({name:item.name,desc:item.desc,affiliateLink:item.affiliateLink||"",badge:item.badge||""});setItemModal({catId:group.id,itemId:item.id});}} size="sm" variant="ghost">Edit</Btn>
          <Btn onClick={()=>delItem(group.id,item.id)} size="sm" variant="danger">🗑</Btn>
        </div>
      </div>)}
      {!group.items.length&&<div style={{padding:"16px",fontFamily:fb,fontSize:12,color:C.muted,textAlign:"center"}}>No resources yet. Click "+ Add" to add one.</div>}
    </div>)}
    {catModal&&<Modal title={catModal==="new"?"New Category":"Rename Category"} onClose={()=>setCatModal(null)}>
      <Inp label="Category Name" value={catForm.cat} onChange={e=>setCatForm({cat:e.target.value})} placeholder="📧 Email Marketing" help="Use an emoji prefix for visual appeal"/>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8}}><Btn onClick={()=>setCatModal(null)} variant="ghost">Cancel</Btn><Btn onClick={saveCat}>{catModal==="new"?"Create":"Save"}</Btn></div>
    </Modal>}
    {itemModal&&<Modal title={itemModal.itemId==="new"?"Add Resource":"Edit Resource"} onClose={()=>setItemModal(null)}>
      <Inp label="Tool / Resource Name *" value={iF.name} onChange={e=>setIF(f=>({...f,name:e.target.value}))} placeholder="ConvertKit"/>
      <Inp label="Description" value={iF.desc} onChange={e=>setIF(f=>({...f,desc:e.target.value}))} placeholder="Best email platform for creators..." multiline rows={2}/>
      <Inp label="Affiliate / Referral Link" value={iF.affiliateLink} onChange={e=>setIF(f=>({...f,affiliateLink:e.target.value}))} placeholder="https://convertkit.com?ref=alias" help="Visitors clicking this go to this URL. Use your affiliate/referral link."/>
      <Sel label="Badge (optional)" value={iF.badge} onChange={e=>setIF(f=>({...f,badge:e.target.value}))} options={BADGES.map(b=>({v:b,l:b||"— None —"}))}/>
      <div style={{background:C.warnBg,borderRadius:6,padding:"9px 12px",marginBottom:14}}><p style={{fontFamily:fb,fontSize:12,color:C.warn,margin:0}}>⚠️ Mark links as "Affiliate" if you earn a commission.</p></div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8}}><Btn onClick={()=>setItemModal(null)} variant="ghost">Cancel</Btn><Btn onClick={saveItem}>{itemModal.itemId==="new"?"Add Resource":"Save"}</Btn></div>
    </Modal>}
  </div>;
}

/* ─── ADMIN SUBSCRIBERS ──────────────────────────────────── */
function AdminSubscribers({ subscribers }) {
  const [q,setQ]=useState("");
  const filtered=subscribers.filter(s=>s.email.toLowerCase().includes(q.toLowerCase())||s.name.toLowerCase().includes(q.toLowerCase()));
  return <div style={{padding:"20px 16px",maxWidth:1260,margin:"0 auto"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18,flexWrap:"wrap",gap:10}}>
      <div><h1 style={{fontFamily:fd,fontSize:24,fontWeight:900,color:C.dark,margin:"0 0 2px"}}>Subscribers</h1>
        <p style={{fontFamily:fb,fontSize:12,color:C.muted,margin:0}}>{subscribers.length} total</p></div>
      <div style={{display:"flex",gap:8,alignItems:"center"}}>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search..." style={{fontFamily:fb,fontSize:13,padding:"8px 12px",border:`1.5px solid ${C.border}`,borderRadius:5,outline:"none",width:180,color:C.text}}/>
        <Btn variant="outline" size="sm">Export CSV</Btn>
      </div>
    </div>
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,overflow:"hidden"}}>
      {filtered.map(s=><div key={s.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 16px",borderBottom:`1px solid ${C.border}`,flexWrap:"wrap",gap:8}}>
        <div style={{flex:1,minWidth:120}}><div style={{fontFamily:fb,fontSize:13,fontWeight:600,color:C.text}}>{s.name}</div><div style={{fontFamily:fb,fontSize:12,color:C.muted}}>{s.email}</div></div>
        <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
          <Tag>{s.source}</Tag>
          <span style={{fontFamily:fb,fontSize:12,color:C.muted}}>{s.date}</span>
        </div>
      </div>)}
      {!filtered.length&&<div style={{padding:24,textAlign:"center",fontFamily:fb,color:C.muted}}>No results found.</div>}
    </div>
  </div>;
}

/* ─── ROOT APP ───────────────────────────────────────────── */
export default function App() {
  useFonts();

  // ── State (localStorage persisted) ──────────────────────
  const [posts,    setPosts    ] = usePersisted("aj_posts",    POSTS_INIT);
  const [products, setProducts ] = usePersisted("aj_products", PRODS_INIT);
  const [podcasts, setPodcasts ] = usePersisted("aj_podcasts", PODS_INIT);
  const [resources,setResources] = usePersisted("aj_resources",RES_INIT);
  const [subs,     setSubs     ] = usePersisted("aj_subs",     SUBS_INIT);

  const [page,         setPage        ] = useState("home");
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedProd, setSelectedProd] = useState(null);
  const [cat,          setCat         ] = useState("All");
  const [adminAuth,    setAdminAuth   ] = useState(false);
  const [editId,       setEditId      ] = useState(null);
  const [toast,        setToast       ] = useState(null);

  const nav    = p  => { setPage(p); window.scrollTo?.(0, 0); };
  const notify = (msg, type="success") => setToast({ msg, type });

  const onSubscribe = (email, name) => {
    if (subs.find(s => s.email === email)) return;
    const today = new Date().toLocaleDateString("en-US", { month:"short", day:"numeric", year:"numeric" });
    setSubs(p => [{ id:Date.now(), email, name:name||email.split("@")[0], date:today, source:"Website" }, ...p]);
    notify("Welcome! Check your inbox 🎉");
  };

  const isAdmin = page.startsWith("admin");
  const post    = posts.find(p => p.id === selectedPost);
  const product = products.find(p => p.id === selectedProd);

  if (page === "admin-login" && !adminAuth) return (
    <div style={{ minHeight:"100vh", background:C.dark, fontFamily:fb }}>
      <style>{GLOBAL_CSS}</style>
      <Nav page={page} nav={nav} adminAuth={false}/>
      <AdminLogin onLogin={() => { setAdminAuth(true); nav("admin-dash"); }} notify={notify}/>
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)}/>}
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:isAdmin ? C.cardAlt : C.bg, fontFamily:fb }}>
      <style>{GLOBAL_CSS}</style>
      <Nav page={page} nav={nav} adminAuth={adminAuth}/>
      <main>
        {page==="home"            && <HomePage posts={posts} products={products} podcasts={podcasts} nav={nav} setPost={setSelectedPost} setProd={setSelectedProd} onSubscribe={onSubscribe}/>}
        {page==="blog"            && <BlogPage posts={posts} nav={nav} setPost={setSelectedPost} cat={cat} setCat={setCat} onSubscribe={onSubscribe}/>}
        {page==="post"            && <PostPage post={post} nav={nav} onSubscribe={onSubscribe}/>}
        {page==="podcast"         && <PodcastPage podcasts={podcasts} nav={nav} onSubscribe={onSubscribe}/>}
        {page==="products"        && <ProductsPage products={products} nav={nav} setProd={setSelectedProd}/>}
        {page==="product"         && <ProductDetail product={product} nav={nav} notify={notify}/>}
        {page==="about"           && <AboutPage onSubscribe={onSubscribe}/>}
        {page==="resources"       && <ResourcesPage resources={resources}/>}
        {page==="admin-dash"      && adminAuth && <AdminDash posts={posts} products={products} podcasts={podcasts} subscribers={subs} nav={nav}/>}
        {page==="admin-posts"     && adminAuth && <AdminPosts posts={posts} setPosts={setPosts} nav={nav} setEditId={setEditId} notify={notify}/>}
        {page==="admin-editor"    && adminAuth && <AdminEditor posts={posts} setPosts={setPosts} nav={nav} editId={editId} setEditId={setEditId} notify={notify} subsCount={subs.length}/>}
        {page==="admin-podcasts"  && adminAuth && <AdminPodcasts podcasts={podcasts} setPodcasts={setPodcasts} notify={notify}/>}
        {page==="admin-products"  && adminAuth && <AdminProducts products={products} setProducts={setProducts} notify={notify}/>}
        {page==="admin-resources" && adminAuth && <AdminResources resources={resources} setResources={setResources} notify={notify}/>}
        {page==="admin-subs"      && adminAuth && <AdminSubscribers subscribers={subs}/>}
      </main>
      {!isAdmin && <Footer nav={nav}/>}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)}/>}
    </div>
  );
}

const GLOBAL_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
  a { color: inherit; }
  input[type=range] { cursor: pointer; }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #E8E4DB; border-radius: 3px; }
  img { display: block; max-width: 100%; }
  @media (max-width: 767px) {
    h1 { word-break: break-word; }
  }
`;
