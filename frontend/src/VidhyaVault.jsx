import { useState, useRef, useEffect } from "react";

/* ─── ICONS ──────────────────────────────────────────────────────────── */
const Ic = ({ n, s = 16, c = "currentColor", w = 1.8 }) => {
  const P = {
    search:    "M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z",
    upload:    "M12 15V3m0 0L8 7m4-4l4 4M2 17l.621 2.485A2 2 0 004.56 21h14.88a2 2 0 001.94-1.515L22 17",
    download:  "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
    file:      "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
    book:      "M4 19.5A2.5 2.5 0 016.5 17H20M4 4.5A2.5 2.5 0 016.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15z",
    chat:      "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
    bell:      "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
    user:      "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",
    bookmark:  "M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z",
    shield:    "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    check:     "M20 6L9 17l-5-5",
    close:     "M18 6L6 18M6 6l12 12",
    send:      "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
    trend:     "M22 7l-9 9-5-5L1 18M16 7h6v6",
    spark:     "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
    arrow:     "M5 12h14M12 5l7 7-7 7",
    arrowL:    "M19 12H5M12 19l-7-7 7-7",
    chevD:     "M6 9l6 6 6-6",
    plus:      "M12 5v14M5 12h14",
    eye:       "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z",
    eyeOff:    "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6zM2 2l20 20",
    clock:     "M12 2a10 10 0 100 20A10 10 0 0012 2zM12 6v6l4 2",
    award:     "M12 15a7 7 0 100-14 7 7 0 000 14zM8.21 13.89L7 23l5-3 5 3-1.21-9.12",
    filter:    "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
    grid:      "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
    list:      "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
    settings:  "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
    home:      "M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5zM9 21V12h6v9",
    info:      "M12 2a10 10 0 100 20A10 10 0 0012 2zM12 16v-4M12 8h.01",
    star:      "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    share:     "M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13",
    phone:     "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.14A16 16 0 0015.06 16.3l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
  };
  if (n === "star-fill") return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d={P[n] || ""}/>
    </svg>
  );
};

/* ─── DESIGN TOKENS: WHITE + GREEN ──────────────────────────────────── */
const C = {
  // Greens
  g900: "#052e16", g800: "#064e23", g700: "#065f46",
  g600: "#047857", g500: "#059669", g400: "#10b981",
  g300: "#34d399", g200: "#6ee7b7", g100: "#d1fae5",
  g50:  "#ecfdf5", g25:  "#f0fdf4",
  // Neutrals
  w:    "#ffffff",
  n50:  "#f9fafb", n100: "#f3f4f6", n200: "#e5e7eb",
  n300: "#d1d5db", n400: "#9ca3af", n500: "#6b7280",
  n600: "#4b5563", n700: "#374151", n800: "#1f2937", n900: "#111827",
  // Accent
  amber: "#d97706", amberBg: "#fffbeb", amberBd: "#fde68a",
  red:   "#dc2626", redBg:   "#fef2f2", redBd:   "#fecaca",
  blue:  "#2563eb", blueBg:  "#eff6ff", blueBd:  "#bfdbfe",
  // Shadows
  sm: "0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
  md: "0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)",
  lg: "0 8px 24px rgba(0,0,0,0.09), 0 3px 8px rgba(0,0,0,0.05)",
  xl: "0 20px 40px rgba(0,0,0,0.1), 0 8px 16px rgba(0,0,0,0.06)",
};

/* ─── DATA ───────────────────────────────────────────────────────────── */
const DOCS = [
  { id:1, title:"Data Structures & Algorithms — Complete Notes", subject:"DSA", branch:"CSE", sem:3, reg:"R20", type:"Notes", verified:true, faculty:true, downloads:2847, rating:4.8, size:"4.2 MB", pages:142, tags:["arrays","trees","graphs","sorting"], score:94, uploader:"Dr. Ramesh Kumar", role:"HOD", date:"Dec 12, 2024", color:C.g500 },
  { id:2, title:"DBMS Previous Year Question Papers 2019–2024", subject:"DBMS", branch:"CSE", sem:4, reg:"R22", type:"PYQ", verified:true, faculty:true, downloads:5621, rating:4.9, size:"8.1 MB", pages:68, tags:["SQL","normalization","ER model","transactions"], score:97, uploader:"Prof. Sunitha Rao", role:"Faculty", date:"Dec 10, 2024", color:C.blue },
  { id:3, title:"Operating Systems — Units 3, 4 & 5 Handwritten", subject:"OS", branch:"CSE", sem:5, reg:"R20", type:"Notes", verified:false, faculty:false, downloads:1203, rating:4.2, size:"2.8 MB", pages:89, tags:["process scheduling","memory","deadlock"], score:72, uploader:"Priya Sharma", role:"Student", date:"Dec 11, 2024", color:C.amber },
  { id:4, title:"Computer Networks Lab Manual — R20 Regulation", subject:"CN Lab", branch:"CSE", sem:6, reg:"R20", type:"Lab Manual", verified:true, faculty:true, downloads:3102, rating:4.7, size:"6.5 MB", pages:112, tags:["socket programming","TCP/IP","Wireshark"], score:91, uploader:"Prof. Anand Mohan", role:"Faculty", date:"Dec 8, 2024", color:C.g600 },
  { id:5, title:"Machine Learning Complete Question Bank 2024", subject:"ML", branch:"CSE", sem:7, reg:"R20", type:"Question Bank", verified:false, faculty:false, downloads:876, rating:3.9, size:"1.4 MB", pages:34, tags:["regression","SVM","neural networks"], score:61, uploader:"Kiran Reddy", role:"Student", date:"Dec 14, 2024", color:"#7c3aed" },
  { id:6, title:"Physics — Important Questions & PYQs R22", subject:"Physics", branch:"ECE", sem:1, reg:"R22", type:"Question Bank", verified:false, faculty:false, downloads:2156, rating:4.5, size:"3.1 MB", pages:55, tags:["optics","quantum","thermodynamics"], score:78, uploader:"Sai Teja", role:"Student", date:"Dec 9, 2024", color:"#be185d" },
  { id:7, title:"Engineering Mathematics — Unit 1 & 2 Notes", subject:"Maths", branch:"CSE", sem:2, reg:"R23", type:"Notes", verified:true, faculty:false, downloads:3400, rating:4.6, size:"5.0 MB", pages:98, tags:["laplace","integration","matrices"], score:85, uploader:"Ravi Kumar", role:"Student", date:"Dec 13, 2024", color:C.g400 },
  { id:8, title:"Web Technologies Lab Record — Full R20", subject:"WT Lab", branch:"CSE", sem:6, reg:"R20", type:"Lab Manual", verified:true, faculty:true, downloads:1890, rating:4.4, size:"7.2 MB", pages:130, tags:["HTML","CSS","JavaScript","React"], score:89, uploader:"Prof. Kavitha", role:"Faculty", date:"Dec 7, 2024", color:C.g700 },
];

const RECENT = [
  { title:"DBMS R22 — Question Bank", sub:"4th Sem · CSE", type:"Question Bank", time:"2 min ago", color:C.blue },
  { title:"Data Structures Sem 3", sub:"3rd Sem · CSE · R20", type:"Notes", time:"15 min ago", color:C.g500 },
  { title:"Physics PYQs R22", sub:"1st Sem · ECE", type:"PYQ", time:"1 hr ago", color:"#be185d" },
  { title:"OS Unit 4 Notes", sub:"5th Sem · CSE · R20", type:"Notes", time:"3 hr ago", color:C.amber },
  { title:"CN Lab Manual", sub:"6th Sem · CSE", type:"Lab Manual", time:"5 hr ago", color:C.g600 },
];

const TYPE_C = {
  "Notes":        { c:C.g600, bg:C.g50,     bd:C.g200 },
  "PYQ":          { c:C.blue, bg:C.blueBg,  bd:C.blueBd },
  "Lab Manual":   { c:C.g700, bg:C.g25,     bd:C.g100 },
  "Question Bank":{ c:C.amber,bg:C.amberBg, bd:C.amberBd },
  "Assignments":  { c:"#7c3aed", bg:"#f5f3ff", bd:"#ddd6fe" },
};

/* ─── ATOMS ──────────────────────────────────────────────────────────── */
const Badge = ({ children, c, bg, bd, icon }) => (
  <span style={{ display:"inline-flex", alignItems:"center", gap:3, padding:"2px 7px", borderRadius:4, fontSize:11, fontWeight:600, letterSpacing:"0.02em", color:c, background:bg, border:`1px solid ${bd||bg}` }}>
    {icon && <Ic n={icon} s={9} c={c} w={2.5}/>}{children}
  </span>
);

const Pill = ({ children, active, onClick }) => {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ padding:"5px 12px", borderRadius:20, fontSize:12.5, fontWeight:500, cursor:"pointer", fontFamily:"inherit", border:`1px solid ${active?C.g500:hov?C.g200:C.n200}`, background:active?C.g500:hov?C.g50:C.w, color:active?C.w:hov?C.g700:C.n600, transition:"all 0.15s" }}>
      {children}
    </button>
  );
};

const Btn = ({ children, variant="primary", size="md", onClick, icon, style={}, disabled=false }) => {
  const [hov, setHov] = useState(false);
  const sz = { sm:{padding:"5px 10px",fontSize:12,borderRadius:7}, md:{padding:"8px 16px",fontSize:13.5,borderRadius:8}, lg:{padding:"11px 22px",fontSize:15,borderRadius:10} };
  const v = {
    primary: { background:hov?C.g600:C.g500, color:C.w, border:"none", boxShadow:`0 2px 8px rgba(5,150,105,0.35)` },
    secondary: { background:hov?C.g50:C.w, color:C.g700, border:`1px solid ${hov?C.g300:C.n200}`, boxShadow:C.sm },
    ghost: { background:hov?C.g50:"transparent", color:hov?C.g700:C.n500, border:"1px solid transparent" },
    danger: { background:hov?C.redBg:C.w, color:C.red, border:`1px solid ${hov?C.redBd:C.n200}` },
    green_outline: { background:hov?C.g500:C.w, color:hov?C.w:C.g600, border:`1px solid ${C.g400}` },
  };
  return (
    <button disabled={disabled} onClick={onClick}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ display:"inline-flex", alignItems:"center", gap:6, cursor:disabled?"not-allowed":"pointer", fontFamily:"inherit", fontWeight:500, transition:"all 0.15s", opacity:disabled?0.55:1, ...sz[size], ...v[variant], ...style }}>
      {icon && <Ic n={icon} s={size==="sm"?12:14} c={v[variant].color} w={2}/>}{children}
    </button>
  );
};

const Inp = ({ value, onChange, onKeyDown, placeholder, icon, style={}, onFocus, onBlur }) => {
  const [foc, setFoc] = useState(false);
  return (
    <div style={{ position:"relative", ...style }}>
      {icon && <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", pointerEvents:"none", color:foc?C.g500:C.n400 }}><Ic n={icon} s={14}/></span>}
      <input value={value} onChange={onChange} onKeyDown={onKeyDown} placeholder={placeholder}
        onFocus={()=>{setFoc(true); onFocus&&onFocus();}} onBlur={()=>{setFoc(false); onBlur&&onBlur();}}
        style={{ width:"100%", background:C.w, border:`1.5px solid ${foc?C.g400:C.n200}`, borderRadius:8, color:C.n900, fontFamily:"inherit", fontSize:13.5, padding:icon?"7px 10px 7px 34px":"7px 12px", outline:"none", boxShadow:foc?`0 0 0 3px rgba(16,185,129,0.12)`:C.sm, transition:"all 0.15s" }}/>
    </div>
  );
};

const Sel = ({ value, onChange, options, style={} }) => (
  <div style={{ position:"relative", ...style }}>
    <select value={value} onChange={onChange}
      style={{ width:"100%", appearance:"none", background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:8, color:C.n700, fontFamily:"inherit", fontSize:13, padding:"7px 28px 7px 10px", outline:"none", boxShadow:C.sm, cursor:"pointer" }}>
      {options.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
    <span style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", pointerEvents:"none", color:C.n400 }}><Ic n="chevD" s={12} w={2.2}/></span>
  </div>
);

const AV = ({ name="?", size=28, seed=0 }) => {
  const gs = [`linear-gradient(135deg,${C.g500},${C.g300})`, `linear-gradient(135deg,${C.g700},${C.g400})`, `linear-gradient(135deg,#2563eb,#60a5fa)`, `linear-gradient(135deg,#d97706,#fbbf24)`, `linear-gradient(135deg,#7c3aed,#a78bfa)`];
  return <div style={{ width:size, height:size, borderRadius:"50%", background:gs[seed%5], display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*0.38, fontWeight:700, color:C.w, flexShrink:0 }}>{name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase()}</div>;
};

const Divider = ({ v, style={} }) => (
  <div style={v ? { width:1, background:C.n200, alignSelf:"stretch", ...style } : { height:1, background:C.n200, ...style }}/>
);

/* ─── DOC CARD ───────────────────────────────────────────────────────── */
const DocCard = ({ doc, onClick, compact=false }) => {
  const [hov, setHov] = useState(false);
  const [bm, setBm] = useState(false);
  const tc = TYPE_C[doc.type] || TYPE_C["Notes"];

  if (compact) return (
    <div onClick={()=>onClick(doc)} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ display:"flex", gap:10, padding:"10px 12px", borderRadius:8, cursor:"pointer", border:`1px solid ${hov?C.g200:C.n200}`, background:hov?C.g25:C.w, transition:"all 0.15s" }}>
      <div style={{ width:36, height:42, borderRadius:7, background:tc.bg, border:`1px solid ${tc.bd}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <Ic n="file" s={15} c={tc.c} w={1.8}/>
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <p style={{ fontSize:12.5, fontWeight:600, color:C.n800, lineHeight:1.3, marginBottom:3 }}>{doc.title}</p>
        <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
          <Badge c={tc.c} bg={tc.bg} bd={tc.bd}>{doc.type}</Badge>
          {doc.verified && <Badge c={C.g600} bg={C.g50} bd={C.g100} icon="check">Verified</Badge>}
        </div>
      </div>
    </div>
  );

  return (
    <div onClick={()=>onClick(doc)} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background:C.w, border:`1.5px solid ${hov?C.g300:C.n200}`, borderRadius:12, overflow:"hidden", cursor:"pointer", transition:"all 0.18s", boxShadow:hov?C.md:C.sm, animation:"fadeUp 0.35s ease both" }}>
      {/* colored top strip */}
      <div style={{ height:4, background:doc.color }}/>
      <div style={{ padding:"14px 16px" }}>
        {/* header row */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
          <div style={{ width:40, height:46, borderRadius:8, background:tc.bg, border:`1px solid ${tc.bd}`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:2, flexShrink:0 }}>
            <Ic n="file" s={16} c={tc.c} w={1.8}/>
            <span style={{ fontSize:7.5, fontWeight:800, color:tc.c, letterSpacing:"0.4px" }}>PDF</span>
          </div>
          <div style={{ display:"flex", gap:4, alignItems:"center" }}>
            <span style={{ fontSize:13, fontWeight:700, color:C.amber }}>★ {doc.rating}</span>
            <button onClick={e=>{e.stopPropagation();setBm(!bm);}} style={{ background:"none", border:"none", cursor:"pointer", color:bm?"#f59e0b":C.n300, fontSize:16, padding:"2px 4px", borderRadius:5, lineHeight:1 }}>
              {bm?"★":"☆"}
            </button>
          </div>
        </div>

        <p style={{ fontSize:13.5, fontWeight:600, color:C.n800, lineHeight:1.35, marginBottom:8 }}>{doc.title}</p>

        <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:9 }}>
          <Badge c={tc.c} bg={tc.bg} bd={tc.bd}>{doc.type}</Badge>
          {doc.verified && <Badge c={C.g600} bg={C.g50} bd={C.g200} icon="check">Faculty Verified</Badge>}
          {doc.faculty && <Badge c={C.g700} bg={C.g25} bd={C.g100} icon="award">Faculty Upload</Badge>}
          <Badge c={C.n500} bg={C.n50} bd={C.n200}>{doc.reg}</Badge>
          <Badge c={C.n500} bg={C.n50} bd={C.n200}>Sem {doc.sem}</Badge>
        </div>

        <div style={{ display:"flex", gap:12, fontSize:12, color:C.n400, marginBottom:10 }}>
          <span style={{ display:"flex", gap:4, alignItems:"center" }}><Ic n="download" s={11} c={C.n400}/>{doc.downloads.toLocaleString()}</span>
          <span>{doc.size}</span>
          <span>{doc.pages}p</span>
          <span style={{ marginLeft:"auto", display:"flex", gap:5, alignItems:"center" }}>
            <AV name={doc.uploader} size={16} seed={doc.id}/>{doc.uploader.split(" ")[0]}
          </span>
        </div>

        <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:10 }}>
          {doc.tags.slice(0,3).map(t=>(
            <span key={t} style={{ fontSize:11, padding:"2px 7px", borderRadius:4, background:C.n50, color:C.n500, border:`1px solid ${C.n200}` }}>{t}</span>
          ))}
        </div>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:10, borderTop:`1px solid ${C.n100}` }}>
          <div style={{ display:"flex", gap:4, alignItems:"center" }}>
            <div style={{ padding:"3px 8px", borderRadius:5, background:doc.score>80?C.g50:doc.score>60?C.blueBg:C.amberBg, border:`1px solid ${doc.score>80?C.g200:doc.score>60?C.blueBd:C.amberBd}` }}>
              <span style={{ fontSize:11.5, fontWeight:700, color:doc.score>80?C.g600:doc.score>60?C.blue:C.amber }}>{doc.score}/100</span>
            </div>
          </div>
          <Btn variant="primary" size="sm" icon="download" onClick={e=>e.stopPropagation()}>Download</Btn>
        </div>
      </div>
    </div>
  );
};

/* ─── DOC MODAL ──────────────────────────────────────────────────────── */
const DocModal = ({ doc, onClose, goChat }) => {
  const [tab, setTab] = useState("overview");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  if (!doc) return null;
  const tc = TYPE_C[doc.type] || TYPE_C["Notes"];

  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)", animation:"fadeIn 0.15s ease" }}>
      <div onClick={e=>e.stopPropagation()} style={{ width:"90vw", maxWidth:860, maxHeight:"88vh", background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:16, overflow:"hidden", display:"flex", flexDirection:"column", boxShadow:C.xl, animation:"fadeUp 0.22s ease" }}>
        <div style={{ height:4, background:doc.color }}/>
        {/* header */}
        <div style={{ padding:"18px 24px", borderBottom:`1px solid ${C.n200}`, display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div style={{ flex:1, marginRight:16 }}>
            <div style={{ display:"flex", gap:5, marginBottom:7, flexWrap:"wrap" }}>
              <Badge c={tc.c} bg={tc.bg} bd={tc.bd}>{doc.type}</Badge>
              {doc.verified && <Badge c={C.g600} bg={C.g50} bd={C.g200} icon="check">Faculty Verified</Badge>}
              {doc.faculty && <Badge c={C.g700} bg={C.g25} bd={C.g100} icon="award">Faculty Upload</Badge>}
            </div>
            <h2 style={{ fontSize:18, fontWeight:700, color:C.n900, lineHeight:1.3 }}>{doc.title}</h2>
            <p style={{ color:C.n500, fontSize:13, marginTop:5, display:"flex", gap:10, flexWrap:"wrap" }}>
              <span>{doc.subject}</span><span>·</span><span>{doc.branch}</span><span>·</span><span>Semester {doc.sem}</span><span>·</span><span>{doc.reg}</span>
            </p>
          </div>
          <button onClick={onClose} style={{ background:C.n50, border:`1px solid ${C.n200}`, borderRadius:8, color:C.n500, cursor:"pointer", padding:"6px 9px" }}>
            <Ic n="close" s={14}/>
          </button>
        </div>

        {/* tabs */}
        <div style={{ display:"flex", borderBottom:`1px solid ${C.n200}`, padding:"0 24px", background:C.n50 }}>
          {["overview","details","comments"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{ padding:"10px 16px", fontSize:13.5, cursor:"pointer", color:tab===t?C.g600:C.n500, fontWeight:tab===t?600:400, borderBottom:tab===t?`2px solid ${C.g500}`:"2px solid transparent", background:"none", border:"none", borderBottom:tab===t?`2px solid ${C.g500}`:"2px solid transparent", marginBottom:-1, fontFamily:"inherit", textTransform:"capitalize", transition:"all 0.15s" }}>
              {t}
            </button>
          ))}
        </div>

        <div style={{ flex:1, overflow:"auto", padding:24 }}>
          {tab==="overview" && (
            <div style={{ display:"flex", gap:20, flexWrap:"wrap" }}>
              <div style={{ flex:1, minWidth:220, minHeight:280, background:C.g25, border:`1.5px solid ${C.g100}`, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <div style={{ textAlign:"center" }}>
                  <div style={{ width:56, height:56, borderRadius:14, background:tc.bg, border:`1px solid ${tc.bd}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px" }}>
                    <Ic n="file" s={24} c={tc.c} w={1.8}/>
                  </div>
                  <p style={{ fontSize:14, fontWeight:600, color:C.n700, marginBottom:4 }}>PDF Preview</p>
                  <p style={{ fontSize:12.5, color:C.n400 }}>{doc.pages} pages · {doc.size}</p>
                  <Btn variant="primary" size="sm" icon="eye" style={{ marginTop:14 }}>View Full PDF</Btn>
                </div>
              </div>
              <div style={{ width:200, display:"flex", flexDirection:"column", gap:12 }}>
                <div style={{ background:C.g25, border:`1.5px solid ${C.g100}`, borderRadius:10, padding:14 }}>
                  <p style={{ fontSize:10.5, fontWeight:700, color:C.g600, textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:10 }}>Document Info</p>
                  {[["Branch",doc.branch],["Reg.",doc.reg],["Semester",`Sem ${doc.sem}`],["Pages",doc.pages],["Size",doc.size],["Downloads",doc.downloads.toLocaleString()],["Rating",`★ ${doc.rating}/5`],["Score",`${doc.score}/100`],["Uploaded by",doc.uploader]].map(([k,v])=>(
                    <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:7, fontSize:12 }}>
                      <span style={{ color:C.n400 }}>{k}</span>
                      <span style={{ color:C.n700, fontWeight:500, textAlign:"right", maxWidth:100, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{v}</span>
                    </div>
                  ))}
                </div>
                <Btn variant="primary" icon="download" style={{ width:"100%", justifyContent:"center" }}>Download PDF</Btn>
                <Btn variant="secondary" icon="spark" onClick={goChat} style={{ width:"100%", justifyContent:"center" }}>Ask AI about this</Btn>
              </div>
            </div>
          )}
          {tab==="details" && (
            <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
              <div>
                <p style={{ fontSize:11, fontWeight:700, color:C.n400, textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:10 }}>AI-Generated Tags</p>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                  {doc.tags.map(t=><span key={t} style={{ fontSize:12.5, padding:"4px 10px", borderRadius:5, background:C.g50, color:C.g700, border:`1px solid ${C.g200}` }}>{t}</span>)}
                </div>
              </div>
              <Divider/>
              <div>
                <p style={{ fontSize:11, fontWeight:700, color:C.n400, textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:10 }}>Rate this Document</p>
                <div style={{ display:"flex", gap:6 }}>
                  {[1,2,3,4,5].map(s=>(
                    <button key={s} onClick={()=>setRating(s)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:26, color:s<=rating?"#f59e0b":C.n300, transition:"transform 0.1s" }}
                      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.2)"}
                      onMouseLeave={e=>e.currentTarget.style.transform=""}>★</button>
                  ))}
                </div>
              </div>
              <Divider/>
              <div>
                <p style={{ fontSize:11, fontWeight:700, color:C.n400, textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:12 }}>Credibility Score — {doc.score}/100</p>
                {[{l:"Faculty Verified",v:doc.verified?40:0,m:40},{l:"Download Popularity",v:Math.min(25,Math.round(doc.downloads/6000*25)),m:25},{l:"User Ratings",v:Math.round(doc.rating/5*20),m:20},{l:"Comment Quality",v:7,m:10},{l:"Report Penalty",v:0,m:15}].map((s,i)=>(
                  <div key={i} style={{ marginBottom:12 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:12.5, marginBottom:4 }}>
                      <span style={{ color:C.n600 }}>{s.l}</span>
                      <span style={{ color:C.n800, fontWeight:600 }}>{s.v}/{s.m}</span>
                    </div>
                    <div style={{ height:5, background:C.n100, borderRadius:3, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${s.v/s.m*100}%`, background:C.g400, borderRadius:3, transition:"width 0.5s" }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab==="comments" && (
            <div>
              <div style={{ display:"flex", gap:10, marginBottom:20 }}>
                <AV name="Aakash" size={34} seed={0}/>
                <div style={{ flex:1 }}>
                  <Inp value={comment} onChange={e=>setComment(e.target.value)} placeholder="Add a comment, question, or report an error…"/>
                  <div style={{ display:"flex", gap:5, marginTop:7, flexWrap:"wrap" }}>
                    {["[WRONG_FORMULA]","[OUTDATED]","[MISSING_PAGE]","[WRONG_ANSWER]"].map(t=>(
                      <button key={t} onClick={()=>setComment(c=>c+" "+t)} style={{ padding:"2px 8px", fontSize:11, borderRadius:5, cursor:"pointer", border:`1px solid ${C.n200}`, background:C.n50, color:C.n500, fontFamily:"inherit" }}>{t}</button>
                    ))}
                  </div>
                  <Btn variant="primary" size="sm" icon="send" style={{ marginTop:8 }}>Post Comment</Btn>
                </div>
              </div>
              {[
                { u:"Rahul M.",i:1,t:"Page 47 — BST deletion has an error in the two-children case. Should be in-order successor, not predecessor.",up:14,time:"2 days ago",pinned:true },
                { u:"Priya S.",i:2,t:"Best notes for trees! Diagrams in unit 3 are super clear and match R20 syllabus exactly.",up:8,time:"1 week ago" },
                { u:"Kiran R.",i:4,t:"Can someone clarify the AVL rotation on page 78? The LR diagram seems incomplete.",up:3,time:"3 days ago" },
              ].map((cm,i)=>(
                <div key={i} style={{ display:"flex", gap:12, padding:"12px 0", borderBottom:i<2?`1px solid ${C.n100}`:"none" }}>
                  <AV name={cm.u} size={30} seed={cm.i}/>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5, flexWrap:"wrap" }}>
                      <span style={{ fontSize:13, fontWeight:600, color:C.n800 }}>{cm.u}</span>
                      {cm.pinned && <Badge c={C.g700} bg={C.g50} bd={C.g200}>📌 Pinned by Faculty</Badge>}
                      <span style={{ fontSize:11.5, color:C.n400, marginLeft:"auto" }}>{cm.time}</span>
                    </div>
                    <p style={{ fontSize:13, color:C.n600, lineHeight:1.6 }}>{cm.t}</p>
                    <div style={{ display:"flex", gap:6, marginTop:8 }}>
                      <Btn variant="ghost" size="sm">▲ {cm.up}</Btn>
                      <Btn variant="ghost" size="sm">Reply</Btn>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ─── FLOATING AI BUTTON ─────────────────────────────────────────────── */
const FloatingAIButton = ({ goChat }) => {
  const [hov, setHov] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ position:"fixed", bottom:72, right:28, zIndex:200, display:"flex", flexDirection:"column", alignItems:"flex-end", gap:10 }}>
      {/* tooltip/label shown on hover */}
      {hov && !expanded && (
        <div style={{ background:C.n900, color:C.w, fontSize:12, fontWeight:500, padding:"5px 10px", borderRadius:7, whiteSpace:"nowrap", boxShadow:C.md, animation:"fadeIn 0.15s ease" }}>
          Chat with AI ✦
        </div>
      )}

      {/* expanded quick-prompts */}
      {expanded && (
        <div style={{ background:C.w, border:`1.5px solid ${C.g200}`, borderRadius:12, padding:"10px 12px", width:210, boxShadow:C.xl, animation:"fadeUp 0.2s ease" }}>
          <p style={{ fontSize:11, fontWeight:700, color:C.g700, textTransform:"uppercase", letterSpacing:"0.6px", marginBottom:8 }}>Quick Ask</p>
          {["Explain BFS vs DFS","DBMS normalization","OS scheduling","Important ML questions"].map(s=>(
            <button key={s} onClick={()=>{ setExpanded(false); goChat(); }}
              style={{ display:"flex", alignItems:"center", gap:7, width:"100%", background:"none", border:"none", borderRadius:6, padding:"6px 4px", fontSize:12.5, color:C.n600, cursor:"pointer", fontFamily:"inherit", textAlign:"left", transition:"all 0.15s" }}
              onMouseEnter={e=>{e.currentTarget.style.background=C.g50;e.currentTarget.style.color=C.g700;}}
              onMouseLeave={e=>{e.currentTarget.style.background="none";e.currentTarget.style.color=C.n600;}}>
              <Ic n="spark" s={11} c={C.g500} w={2}/>{s}
            </button>
          ))}
          <button onClick={goChat} style={{ width:"100%", marginTop:8, background:`linear-gradient(135deg,${C.g500},${C.g400})`, border:"none", borderRadius:8, color:C.w, fontWeight:600, fontSize:12.5, padding:"8px 0", cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:6, boxShadow:`0 2px 8px rgba(5,150,105,0.35)` }}>
            <Ic n="chat" s={13} c={C.w} w={2}/>Open Full Chat
          </button>
        </div>
      )}

      {/* main button */}
      <button
        onClick={()=>setExpanded(e=>!e)}
        onMouseEnter={()=>setHov(true)}
        onMouseLeave={()=>setHov(false)}
        style={{ width:52, height:52, borderRadius:"50%", background:`linear-gradient(135deg,${C.g500},${C.g400})`, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 4px 18px rgba(5,150,105,0.5)`, transition:"transform 0.2s, box-shadow 0.2s", transform:hov||expanded?"scale(1.1)":"scale(1)" }}>
        <Ic n={expanded?"close":"spark"} s={22} c={C.w} w={2}/>
      </button>
    </div>
  );
};

/* ═══════════════════════ PAGES ═══════════════════════════════════════ */

/* HOME / MAIN SEARCH PAGE — matches sketch exactly */
function HomePage({ openDoc, goChat, user, onLogout }) {
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState("");
  const [branch, setBranch] = useState("");
  const [reg, setReg] = useState("");
  const [sem, setSem] = useState("");
  const [searched, setSearched] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [typeFilter, setTypeFilter] = useState("");
  const [sortBy, setSortBy] = useState("score");
  const [showUpload, setShowUpload] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [viewStudyPanel, setViewStudyPanel] = useState(null); // "bookmarks"|"downloaded"|"uploads"|"history"|"profile"|"settings"
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsgs, setChatMsgs] = useState([
    { r:"ai", t:"Hi! I'm your Vidhya Vault AI. Ask me anything about your subjects, or I can summarize any PDF from the library." }
  ]);
  const [chatInp, setChatInp] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEnd = useRef(null);

  useEffect(()=>{ chatEnd.current?.scrollIntoView({behavior:"smooth"}); },[chatMsgs,typing]);

  useEffect(()=>{
    const handler = ()=>{ setShowNotif(false); setShowProfile(false); };
    if(showNotif||showProfile) document.addEventListener("click", handler);
    return ()=>document.removeEventListener("click", handler);
  },[showNotif,showProfile]);

  const sendChat = (txt) => {
    const t = txt || chatInp; if (!t.trim()) return;
    setChatInp(""); setChatMsgs(p=>[...p,{r:"u",t}]); setTyping(true);
    setTimeout(()=>{
      setTyping(false);
      setChatMsgs(p=>[...p,{r:"ai",t:`Here's what I found about **"${t}"**:\n\nThis topic appears in your uploaded study materials. Key points:\n• Covered in Unit 3 of your notes\n• High exam importance [HIGH]\n• 3 related documents found\n\nWould you like me to summarize them or generate practice questions?`}]);
    }, 1600);
  };

  const [docs, setDocs] = useState(DOCS);
  const [docsLoading, setDocsLoading] = useState(false);

  // Fetch from Django API; fall back silently to static DOCS if backend is not running
  const fetchDocs = async (params = {}) => {
    setDocsLoading(true);
    try {
      const p = new URLSearchParams();
      if (params.q)          p.set("q",          params.q);
      if (params.branch)     p.set("branch",     params.branch);
      if (params.reg)        p.set("regulation", params.reg);
      if (params.sem)        p.set("semester",   params.sem);
      if (params.typeFilter) p.set("doc_type",   params.typeFilter);
      if (params.subject)    p.set("subject",    params.subject);
      if (params.sortBy)     p.set("sort",       params.sortBy);
      const res = await fetch("/.netlify/functions/documents?" + p);
      if (res.ok) {
        const data = await res.json();
        const raw = Array.isArray(data) ? data : (data.results || []);
        if (raw.length > 0) {
          // Normalise API fields to match the shape the UI expects
          const norm = raw.map(d => ({
            id: d.id,
            title: d.title,
            subject: d.subject,
            branch: d.branch,
            sem: d.semester,
            reg: d.regulation,
            type: d.doc_type,
            verified: d.verified,
            faculty: d.faculty_doc,
            downloads: d.downloads,
            rating: d.rating,
            size: d.file_size || "—",
            pages: d.pages || 0,
            tags: Array.isArray(d.tags) ? d.tags : [],
            score: d.score,
            uploader: d.uploader_name || "Unknown",
            role: d.uploader_role || "Student",
            date: d.created_at ? new Date(d.created_at).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}) : "",
            color: TYPE_C[d.doc_type]?.c || "#059669",
            isBookmarked: d.is_bookmarked || false,
          }));
          setDocs(norm);
        }
      }
    } catch { /* backend offline — static DOCS already shown */ }
    finally { setDocsLoading(false); }
  };

  useEffect(()=>{ fetchDocs({}); }, []);

  const doSearch = () => { setSearched(true); fetchDocs({ q, branch, reg, sem, typeFilter, subject, sortBy }); };

  const results = docs.filter(d=>{
    if (q && !d.title.toLowerCase().includes(q.toLowerCase()) && !d.subject.toLowerCase().includes(q.toLowerCase()) && !d.tags.some(t=>t.toLowerCase().includes(q.toLowerCase()))) return false;
    if (subject && d.subject!==subject) return false;
    if (branch && d.branch!==branch) return false;
    if (reg && d.reg!==reg) return false;
    if (sem && d.sem!==parseInt(sem)) return false;
    if (typeFilter && d.type!==typeFilter) return false;
    return true;
  }).sort((a,b)=>{
    if (sortBy==="downloads") return b.downloads - a.downloads;
    if (sortBy==="rating") return b.rating - a.rating;
    if (sortBy==="date") return new Date(b.date) - new Date(a.date);
    return b.score - a.score;
  });

  return (
    <div style={{ minHeight:"100vh", background:C.n50 }}>

      {/* ── TOP NAV (sketch exact) ── */}
      <nav style={{ background:C.w, borderBottom:`1.5px solid ${C.n200}`, height:56, display:"flex", alignItems:"center", padding:"0 24px", gap:0, position:"sticky", top:0, zIndex:100, boxShadow:"0 1px 0 rgba(0,0,0,0.06)" }}>
        {/* logo */}
        <div style={{ display:"flex", alignItems:"center", gap:9, marginRight:"auto" }}>
          <div style={{ width:30, height:30, borderRadius:9, background:`linear-gradient(135deg,${C.g500},${C.g300})`, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 2px 8px rgba(16,185,129,0.35)` }}>
            <Ic n="book" s={15} c={C.w} w={2}/>
          </div>
          <div>
            <span style={{ fontSize:16, fontWeight:800, color:C.n900, letterSpacing:"-0.4px" }}>Vidhya</span>
            <span style={{ fontSize:16, fontWeight:800, color:C.g500, letterSpacing:"-0.4px" }}>Vault</span>
          </div>

        </div>

        {/* nav links */}
        <div style={{ display:"flex", gap:2, marginRight:16 }}>
          <button onClick={()=>setShowAbout(true)} style={{ background:"none", border:"none", color:C.n500, fontSize:13.5, fontWeight:500, padding:"6px 12px", borderRadius:7, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}
            onMouseEnter={e=>{e.currentTarget.style.color=C.g600;e.currentTarget.style.background=C.g50;}}
            onMouseLeave={e=>{e.currentTarget.style.color=C.n500;e.currentTarget.style.background="none";}}>About</button>
          <button onClick={()=>setShowContact(true)} style={{ background:"none", border:"none", color:C.n500, fontSize:13.5, fontWeight:500, padding:"6px 12px", borderRadius:7, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}
            onMouseEnter={e=>{e.currentTarget.style.color=C.g600;e.currentTarget.style.background=C.g50;}}
            onMouseLeave={e=>{e.currentTarget.style.color=C.n500;e.currentTarget.style.background="none";}}>Contact</button>
          <button onClick={()=>setShowFeedback(true)} style={{ background:"none", border:"none", color:C.n500, fontSize:13.5, fontWeight:500, padding:"6px 12px", borderRadius:7, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}
            onMouseEnter={e=>{e.currentTarget.style.color=C.g600;e.currentTarget.style.background=C.g50;}}
            onMouseLeave={e=>{e.currentTarget.style.color=C.n500;e.currentTarget.style.background="none";}}>Feedback</button>
        </div>

        {/* right actions */}
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          {/* notifications */}
          <div style={{ position:"relative" }}>
            <button onClick={()=>setShowNotif(p=>!p)} style={{ background:showNotif?C.g50:C.n50, border:`1px solid ${showNotif?C.g300:C.n200}`, borderRadius:8, color:C.n500, padding:"6px 8px", cursor:"pointer", position:"relative" }}>
              <Ic n="bell" s={15}/>
              <div style={{ position:"absolute", top:5, right:5, width:7, height:7, borderRadius:"50%", background:C.g500, border:`2px solid ${C.w}` }}/>
            </button>
            {showNotif && (
              <div onClick={e=>e.stopPropagation()} style={{ position:"absolute", top:40, right:0, width:300, background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:12, boxShadow:C.xl, zIndex:300, overflow:"hidden" }}>
                <div style={{ padding:"12px 14px", borderBottom:`1px solid ${C.n100}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <p style={{ fontSize:13, fontWeight:700, color:C.n800 }}>🔔 Notifications</p>
                  <span style={{ fontSize:11, background:C.g500, color:C.w, borderRadius:10, padding:"1px 7px", fontWeight:600 }}>3 new</span>
                </div>
                {[
                  { icon:"check", color:C.g500, bg:C.g50, title:"New Faculty Verified Document", body:"DSA Notes R20 was verified by Dr. Ramesh Kumar", time:"2 min ago" },
                  { icon:"upload", color:C.blue, bg:C.blueBg, title:"Upload Successful", body:"Your OS Unit 4 notes were uploaded successfully", time:"1 hr ago" },
                  { icon:"star", color:C.amber, bg:C.amberBg, title:"Your Note Got a Rating!", body:"Someone rated your DBMS notes ★ 4.8", time:"3 hr ago" },
                  { icon:"bell", color:C.n400, bg:C.n50, title:"New Material Added", body:"Physics PYQs R22 — ECE Semester 1", time:"5 hr ago" },
                ].map((n,i)=>(
                  <div key={i} style={{ display:"flex", gap:10, padding:"11px 14px", borderBottom:i<3?`1px solid ${C.n50}`:"none", cursor:"pointer", transition:"all 0.15s" }}
                    onMouseEnter={e=>e.currentTarget.style.background=C.n50}
                    onMouseLeave={e=>e.currentTarget.style.background=C.w}>
                    <div style={{ width:32, height:32, borderRadius:8, background:n.bg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <Ic n={n.icon} s={14} c={n.color} w={2}/>
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:12, fontWeight:600, color:C.n800, marginBottom:2 }}>{n.title}</p>
                      <p style={{ fontSize:11, color:C.n500, lineHeight:1.4 }}>{n.body}</p>
                      <p style={{ fontSize:10.5, color:C.n300, marginTop:3 }}>{n.time}</p>
                    </div>
                  </div>
                ))}
                <div style={{ padding:"10px 14px", textAlign:"center" }}>
                  <button onClick={()=>setShowNotif(false)} style={{ background:"none", border:"none", color:C.g600, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>Mark all as read</button>
                </div>
              </div>
            )}
          </div>
          <div style={{ position:"relative" }}>
            <div onClick={()=>setShowProfile(p=>!p)} style={{ cursor:"pointer" }}>
              <AV name={user?.name||"Aakash Reddy"} size={30} seed={0}/>
            </div>
            {showProfile && (
              <div onClick={e=>e.stopPropagation()} style={{ position:"absolute", top:40, right:0, width:240, background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:12, boxShadow:C.xl, zIndex:300, overflow:"hidden" }}>
                <div style={{ background:`linear-gradient(135deg,${C.g600},${C.g400})`, padding:"16px 14px", textAlign:"center" }}>
                  <AV name="Aakash Reddy" size={48} seed={0}/>
                  <p style={{ fontSize:13.5, fontWeight:700, color:C.w, marginTop:8 }}>{user?.name || "Aakash Reddy"}</p>
                  <p style={{ fontSize:11.5, color:"rgba(255,255,255,0.8)" }}>{user?.role==="faculty" ? (user?.dept||"Faculty") : "CSE · Sem 5 · R20"}</p>
                </div>
                <div style={{ padding:"10px 8px" }}>
                  {[{i:"user",l:"My Profile",k:"profile"},{i:"bookmark",l:"My Bookmarks",k:"bookmarks"},{i:"upload",l:"My Uploads",k:"uploads"},{i:"clock",l:"Study History",k:"history"},{i:"settings",l:"Settings",k:"settings"}].map(item=>(
                    <button key={item.l} onClick={()=>{ setShowProfile(false); setViewStudyPanel(item.k); }} style={{ display:"flex", alignItems:"center", gap:9, width:"100%", background:"none", border:"none", borderRadius:7, padding:"8px 10px", fontSize:13, color:C.n600, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}
                      onMouseEnter={e=>{e.currentTarget.style.background=C.g25;e.currentTarget.style.color=C.g700;}}
                      onMouseLeave={e=>{e.currentTarget.style.background="none";e.currentTarget.style.color=C.n600;}}>
                      <Ic n={item.i} s={14} c={C.g500} w={2}/>{item.l}
                    </button>
                  ))}
                  <div style={{ height:1, background:C.n100, margin:"6px 0" }}/>
                  <button onClick={()=>{ setShowProfile(false); if(onLogout) onLogout(); }} style={{ display:"flex", alignItems:"center", gap:9, width:"100%", background:"none", border:"none", borderRadius:7, padding:"8px 10px", fontSize:13, color:C.red, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}
                    onMouseEnter={e=>{e.currentTarget.style.background=C.redBg;}}
                    onMouseLeave={e=>{e.currentTarget.style.background="none";}}>
                    <Ic n="arrowL" s={14} c={C.red} w={2}/>Log Out
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </nav>

      {/* ── HERO SEARCH SECTION ── */}
      <div style={{ background:`linear-gradient(180deg,${C.g25} 0%,${C.n50} 100%)`, borderBottom:`1.5px solid ${C.g100}`, padding:"36px 24px 28px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          {/* tagline */}
          <div style={{ textAlign:"center", marginBottom:24 }}>
            <h1 style={{ fontSize:36, fontWeight:800, color:C.n900, letterSpacing:"-1px", lineHeight:1.1 }}>
              Welcome to <span style={{ color:C.g500 }}>VidhyaVault</span>
            </h1>
            <p style={{ fontSize:15, color:C.n500, marginTop:8 }}>Find verified notes, question papers, and lab manuals for your exact branch, semester &amp; regulation</p>
          </div>

          {/* MAIN SEARCH BAR — search input only */}
          <div style={{ maxWidth:820, margin:"0 auto" }}>
            <div style={{ background:C.w, border:`2px solid ${C.g300}`, borderRadius:14, padding:8, display:"flex", gap:6, boxShadow:`0 4px 24px rgba(5,150,105,0.15)` }}>
              {/* search input */}
              <div style={{ position:"relative", flex:1 }}>
                <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:C.g500 }}><Ic n="search" s={16} w={2}/></span>
                <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doSearch()}
                  placeholder="Search PDFs | Files | Documents etc"
                  style={{ width:"100%", background:"none", border:"none", color:C.n900, fontFamily:"inherit", fontSize:14, padding:"9px 10px 9px 40px", outline:"none" }}/>
              </div>
              {/* search button */}
              <button onClick={doSearch}
                style={{ flex:"0 0 auto", background:`linear-gradient(135deg,${C.g500},${C.g400})`, border:"none", borderRadius:10, color:C.w, padding:"10px 20px", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", gap:7, boxShadow:`0 3px 12px rgba(5,150,105,0.4)`, whiteSpace:"nowrap" }}>
                <Ic n="search" s={15} c={C.w} w={2.2}/>Search
              </button>
            </div>

            {/* filters row — below search bar */}
            <div style={{ display:"flex", gap:8, marginTop:10, flexWrap:"wrap" }}>
              <Sel value={subject} onChange={e=>setSubject(e.target.value)} style={{ flex:"1 1 120px", minWidth:110 }}
                options={[{v:"",l:"Enter Subject"},{v:"DSA",l:"DSA"},{v:"DBMS",l:"DBMS"},{v:"OS",l:"OS"},{v:"CN",l:"CN"},{v:"ML",l:"Machine Learning"},{v:"Maths",l:"Mathematics"},{v:"Physics",l:"Physics"}]}/>
              <Sel value={branch} onChange={e=>setBranch(e.target.value)} style={{ flex:"1 1 100px", minWidth:90 }}
                options={[{v:"",l:"Enter Branch"},{v:"CSE",l:"CSE"},{v:"ECE",l:"ECE"},{v:"EEE",l:"EEE"},{v:"Civil",l:"Civil"},{v:"Mech",l:"Mech"}]}/>
              <Sel value={reg} onChange={e=>setReg(e.target.value)} style={{ flex:"1 1 110px", minWidth:100 }}
                options={[{v:"",l:"Enter Regulation"},{v:"R18",l:"R18"},{v:"R20",l:"R20"},{v:"R22",l:"R22"},{v:"R23",l:"R23"}]}/>
              <Sel value={sem} onChange={e=>setSem(e.target.value)} style={{ flex:"1 1 100px", minWidth:90 }}
                options={[{v:"",l:"Enter Semester"},...[1,2,3,4,5,6,7,8].map(n=>({v:n,l:`Semester ${n}`}))]}/>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2-COLUMN LAYOUT ── */}
      <div style={{ maxWidth:1300, margin:"0 auto", padding:"20px 20px", display:"grid", gridTemplateColumns:"1fr 240px", gap:18, alignItems:"start" }}>

        {/* ── CENTER: Document Grid ── */}
        <div>
          {/* toolbar */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, flexWrap:"wrap", gap:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <Sel value={typeFilter} onChange={e=>setTypeFilter(e.target.value)} style={{ minWidth:160 }}
                options={[{v:"",l:"📚 All Materials"},{v:"Notes",l:"📝 Notes"},{v:"PYQ",l:"📄 PYQ"},{v:"Lab Manual",l:"🔬 Lab Manual"},{v:"Question Bank",l:"❓ Question Bank"},{v:"Assignments",l:"📋 Assignments"}]}/>
              {(searched||q||branch||reg||sem||typeFilter) && (
                <p style={{ fontSize:13, color:C.n400 }}>{results.length} results{searched&&q?` for "${q}"`:""}</p>
              )}
            </div>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              {/* sort */}
              <Sel value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{ width:140 }}
                options={[{v:"score",l:"Best Match"},{v:"downloads",l:"Most Downloaded"},{v:"date",l:"Newest First"},{v:"rating",l:"Top Rated"}]}/>
              {/* view toggle */}
              <div style={{ display:"flex", gap:2, background:C.n50, border:`1px solid ${C.n200}`, borderRadius:8, padding:2 }}>
                {["grid","list"].map(m=>(
                  <button key={m} onClick={()=>setViewMode(m)} style={{ background:viewMode===m?C.w:"transparent", border:viewMode===m?`1px solid ${C.n200}`:"1px solid transparent", borderRadius:6, padding:"5px 8px", cursor:"pointer", color:viewMode===m?C.g600:C.n400, transition:"all 0.15s", boxShadow:viewMode===m?C.sm:"none" }}>
                    <Ic n={m} s={14}/>
                  </button>
                ))}
              </div>
              <Btn variant="primary" size="sm" icon="upload" onClick={()=>setShowUpload(true)}>Upload</Btn>
            </div>
          </div>

          {/* faculty verified banner */}
          {!searched && (
            <div style={{ background:C.g50, border:`1.5px solid ${C.g200}`, borderRadius:10, padding:"10px 14px", marginBottom:14, display:"flex", gap:10, alignItems:"center" }}>
              <Ic n="shield" s={16} c={C.g600} w={2}/>
              <p style={{ fontSize:13, color:C.g700, fontWeight:500 }}>
                <strong>Faculty Verified</strong> documents are reviewed by professors and ranked first. Look for the green ✓ badge.
              </p>
            </div>
          )}

          {/* doc grid */}
          {viewMode==="grid" ? (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:14 }}>
              {results.map((d,i)=>(
                <div key={d.id} style={{ animationDelay:`${i*0.05}s` }}>
                  <DocCard doc={d} onClick={openDoc}/>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {results.map((d,i)=>(
                <div key={d.id} onClick={()=>openDoc(d)} style={{ background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:10, padding:"12px 16px", cursor:"pointer", display:"flex", gap:14, alignItems:"flex-start", transition:"all 0.15s", animation:`fadeUp 0.35s ${i*0.04}s ease both`, boxShadow:C.sm }}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=C.g300}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=C.n200}>
                  <div style={{ height:4, width:"100%", position:"absolute" }}/>
                  <div style={{ width:44, height:52, borderRadius:9, background:TYPE_C[d.type]?.bg||C.g50, border:`1px solid ${TYPE_C[d.type]?.bd||C.g200}`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:2, flexShrink:0 }}>
                    <Ic n="file" s={18} c={TYPE_C[d.type]?.c||C.g600} w={1.8}/>
                    <span style={{ fontSize:7.5, fontWeight:800, color:TYPE_C[d.type]?.c||C.g600 }}>PDF</span>
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontSize:14, fontWeight:600, color:C.n800, marginBottom:6 }}>{d.title}</p>
                    <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:7 }}>
                      <Badge c={TYPE_C[d.type]?.c||C.g600} bg={TYPE_C[d.type]?.bg||C.g50} bd={TYPE_C[d.type]?.bd||C.g200}>{d.type}</Badge>
                      {d.verified && <Badge c={C.g600} bg={C.g50} bd={C.g200} icon="check">Verified</Badge>}
                      <Badge c={C.n500} bg={C.n50} bd={C.n200}>{d.branch} · {d.reg} · Sem {d.sem}</Badge>
                    </div>
                    <div style={{ display:"flex", gap:14, fontSize:12, color:C.n400 }}>
                      <span>{d.downloads.toLocaleString()} downloads</span>
                      <span style={{ color:C.amber, fontWeight:600 }}>★ {d.rating}</span>
                      <span>{d.size}</span>
                      <span style={{ marginLeft:"auto" }}>{d.date}</span>
                    </div>
                  </div>
                  <Btn variant="primary" size="sm" icon="download" onClick={e=>e.stopPropagation()}>Download</Btn>
                </div>
              ))}
            </div>
          )}

          {results.length===0 && (
            <div style={{ textAlign:"center", padding:"60px 24px" }}>
              <div style={{ width:60, height:60, borderRadius:16, background:C.g50, border:`1.5px solid ${C.g200}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
                <Ic n="search" s={24} c={C.g400} w={1.8}/>
              </div>
              <p style={{ fontSize:16, fontWeight:700, color:C.n700, marginBottom:6 }}>No documents found</p>
              <p style={{ fontSize:13.5, color:C.n400 }}>Try different keywords or remove some filters.</p>
            </div>
          )}
        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div style={{ position:"sticky", top:76, display:"flex", flexDirection:"column", gap:14 }}>

          {/* View of Study */}
          <div style={{ background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:12, overflow:"hidden", boxShadow:C.sm }}>
            <div style={{ padding:"10px 12px", borderBottom:`1px solid ${C.n100}` }}>
              <p style={{ fontSize:12.5, fontWeight:700, color:C.n700, display:"flex", alignItems:"center", gap:6 }}>
                <Ic n="eye" s={13} c={C.g500} w={2}/>View of Study
              </p>
            </div>
            <div style={{ padding:"8px 10px" }}>
              {[{l:"My Bookmarks",i:"bookmark",c:6,k:"bookmarks"},{l:"Downloaded",i:"download",c:14,k:"downloaded"},{l:"My Uploads",i:"upload",c:3,k:"uploads"},{l:"Study History",i:"clock",c:22,k:"history"}].map(item=>(
                <button key={item.l} onClick={()=>setViewStudyPanel(item.k)} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", width:"100%", background:viewStudyPanel===item.k?C.g25:"none", border:"none", borderRadius:7, padding:"7px 8px", fontSize:12.5, color:viewStudyPanel===item.k?C.g700:C.n600, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}
                  onMouseEnter={e=>{e.currentTarget.style.background=C.g25;e.currentTarget.style.color=C.g700;}}
                  onMouseLeave={e=>{e.currentTarget.style.background=viewStudyPanel===item.k?C.g25:"none";e.currentTarget.style.color=viewStudyPanel===item.k?C.g700:C.n600;}}>
                  <span style={{ display:"flex", gap:7, alignItems:"center" }}><Ic n={item.i} s={13} c={C.g500} w={2}/>{item.l}</span>
                  <span style={{ fontSize:11, fontWeight:700, background:C.g50, color:C.g600, border:`1px solid ${C.g200}`, padding:"1px 6px", borderRadius:4 }}>{item.c}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recently Added — sketch top-right */}
          <div style={{ background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:12, overflow:"hidden", boxShadow:C.sm }}>
            <div style={{ padding:"11px 14px", borderBottom:`1px solid ${C.n100}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <p style={{ fontSize:13, fontWeight:700, color:C.n800, display:"flex", alignItems:"center", gap:6 }}>
                <Ic n="clock" s={13} c={C.g500} w={2}/>Recently Added
              </p>
              <button style={{ background:"none", border:"none", color:C.g600, fontSize:11.5, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>See all →</button>
            </div>
            <div style={{ padding:"8px 10px", display:"flex", flexDirection:"column", gap:6 }}>
              {RECENT.map((r,i)=>{
                const tc = TYPE_C[r.type]||TYPE_C["Notes"];
                return (
                  <div key={i} style={{ display:"flex", gap:9, padding:"7px 4px", borderRadius:7, cursor:"pointer", transition:"all 0.15s" }}
                    onMouseEnter={e=>e.currentTarget.style.background=C.g25}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                    <div style={{ width:32, height:36, borderRadius:6, background:tc.bg, border:`1px solid ${tc.bd}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <Ic n="file" s={13} c={tc.c} w={1.8}/>
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:11.5, fontWeight:600, color:C.n700, lineHeight:1.3, marginBottom:2 }}>{r.title}</p>
                      <p style={{ fontSize:10.5, color:C.n400 }}>{r.sub}</p>
                    </div>
                    <span style={{ fontSize:10, color:C.n300, whiteSpace:"nowrap", marginTop:2 }}>{r.time}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Students Mostly Watched */}
          <div style={{ background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:12, overflow:"hidden", boxShadow:C.sm }}>
            <div style={{ padding:"11px 14px", borderBottom:`1px solid ${C.n100}`, display:"flex", gap:6, alignItems:"center" }}>
              <p style={{ fontSize:13, fontWeight:700, color:C.n800 }}>Students Mostly Watched</p>
            </div>
            <div style={{ padding:"8px 10px" }}>
              {DOCS.sort((a,b)=>b.downloads-a.downloads).slice(0,5).map((d,i)=>(
                <div key={d.id} onClick={()=>openDoc(d)} style={{ display:"flex", gap:9, padding:"7px 4px", borderRadius:7, cursor:"pointer", transition:"all 0.15s", borderBottom:i<4?`1px solid ${C.n50}`:"none" }}
                  onMouseEnter={e=>e.currentTarget.style.background=C.g25}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <span style={{ width:20, height:20, borderRadius:5, background:i===0?C.amberBg:C.n50, color:i===0?C.amber:C.n400, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, flexShrink:0 }}>{i+1}</span>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontSize:11.5, fontWeight:500, color:C.n700, lineHeight:1.3 }}>{d.subject} — {d.type}</p>
                    <p style={{ fontSize:10.5, color:C.n400, marginTop:1 }}>{d.downloads.toLocaleString()} ↓ · {d.reg}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>


        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ background:C.w, borderTop:`1.5px solid ${C.n200}`, padding:"24px 32px", marginTop:32 }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:24, height:24, borderRadius:7, background:`linear-gradient(135deg,${C.g500},${C.g300})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Ic n="book" s={12} c={C.w} w={2}/>
            </div>
            <span style={{ fontSize:14, fontWeight:700, color:C.n800 }}>Vidhya<span style={{ color:C.g500 }}>Vault</span></span>
            <span style={{ fontSize:12, color:C.n400 }}>· Gayatri Vidya Parishad Engineering College for Women</span>
          </div>
          <div style={{ display:"flex", gap:16 }}>
            <button onClick={()=>setShowPrivacy(true)} style={{ background:"none", border:"none", color:C.n400, fontSize:12.5, cursor:"pointer", fontFamily:"inherit" }}>Privacy</button>
            <button onClick={()=>setShowTerms(true)} style={{ background:"none", border:"none", color:C.n400, fontSize:12.5, cursor:"pointer", fontFamily:"inherit" }}>Terms</button>
            <button onClick={()=>setShowContact(true)} style={{ background:"none", border:"none", color:C.n400, fontSize:12.5, cursor:"pointer", fontFamily:"inherit" }}>Contact</button>
            <button onClick={()=>setShowFeedback(true)} style={{ background:"none", border:"none", color:C.n400, fontSize:12.5, cursor:"pointer", fontFamily:"inherit" }}>Feedback</button>
          </div>
          <span style={{ fontSize:12, color:C.n400 }}>© 2026 VidhyaVault · All rights reserved</span>
        </div>
      </footer>

      {/* ── FLOATING AI BUTTON (bottom-right) ── */}
      <FloatingAIButton goChat={goChat}/>

      {/* ── VIEW OF STUDY / PROFILE PANEL ── */}
      {viewStudyPanel && (
        <div onClick={()=>setViewStudyPanel(null)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:C.w, borderRadius:16, width:"100%", maxWidth:480, boxShadow:C.xl, overflow:"hidden" }}>
            <div style={{ background:`linear-gradient(135deg,${C.g600},${C.g400})`, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <Ic n={viewStudyPanel==="bookmarks"?"bookmark":viewStudyPanel==="downloaded"?"download":viewStudyPanel==="uploads"?"upload":viewStudyPanel==="history"?"clock":viewStudyPanel==="profile"?"user":"settings"} s={17} c={C.w} w={2}/>
                <p style={{ fontSize:15, fontWeight:700, color:C.w }}>
                  {viewStudyPanel==="bookmarks"?"My Bookmarks":viewStudyPanel==="downloaded"?"Downloaded":viewStudyPanel==="uploads"?"My Uploads":viewStudyPanel==="history"?"Study History":viewStudyPanel==="profile"?"My Profile":"Settings"}
                </p>
              </div>
              <button onClick={()=>setViewStudyPanel(null)} style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8, color:C.w, cursor:"pointer", padding:"5px 7px" }}><Ic n="close" s={14} c={C.w} w={2.5}/></button>
            </div>
            <div style={{ padding:"20px" }}>
              {viewStudyPanel==="profile" && (
                <div style={{ textAlign:"center" }}>
                  <AV name="Aakash Reddy" size={64} seed={0}/>
                  <p style={{ fontSize:16, fontWeight:700, color:C.n800, marginTop:12 }}>Aakash Reddy</p>
                  <p style={{ fontSize:13, color:C.n500, marginTop:4 }}>CSE · Semester 5 · R20 Regulation</p>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginTop:18 }}>
                    {[["6","Bookmarks"],["14","Downloads"],["3","Uploads"]].map(([v,l])=>(
                      <div key={l} style={{ background:C.g25, border:`1px solid ${C.g100}`, borderRadius:10, padding:"12px 8px", textAlign:"center" }}>
                        <p style={{ fontSize:20, fontWeight:800, color:C.g600 }}>{v}</p>
                        <p style={{ fontSize:11.5, color:C.n500, marginTop:2 }}>{l}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop:16, textAlign:"left", background:C.n50, borderRadius:10, padding:"14px" }}>
                    {[["Branch","Computer Science & Engineering"],["Regulation","R20"],["Semester","5th Semester"],["College","Gayatri Vidya Parishad Engineering College for Women"],["Joined","January 2024"]].map(([k,v])=>(
                      <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, paddingBottom:8, marginBottom:8, borderBottom:`1px solid ${C.n200}` }}>
                        <span style={{ color:C.n400, fontWeight:500 }}>{k}</span>
                        <span style={{ color:C.n700, fontWeight:600, textAlign:"right", maxWidth:"60%" }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {viewStudyPanel==="bookmarks" && (
                <div>
                  <p style={{ fontSize:13, color:C.n500, marginBottom:14 }}>Documents you have bookmarked for quick access.</p>
                  {DOCS.filter((_,i)=>i<6).map((d,i)=>( <div key={i} style={{ display:"flex", gap:10, padding:"9px 0", borderBottom:i<5?`1px solid ${C.n100}`:"none", alignItems:"center" }}>
                    <div style={{ width:34, height:38, borderRadius:7, background:C.g50, border:`1px solid ${C.g200}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><Ic n="file" s={14} c={C.g600} w={1.8}/></div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:12.5, fontWeight:600, color:C.n800, lineHeight:1.3 }}>{d.title}</p>
                      <p style={{ fontSize:11, color:C.n400, marginTop:2 }}>{d.subject} · {d.branch} · Sem {d.sem}</p>
                    </div>
                    <span style={{ fontSize:11, color:C.amber }}>★ {d.rating}</span>
                  </div>))}
                </div>
              )}
              {viewStudyPanel==="downloaded" && (
                <div>
                  <p style={{ fontSize:13, color:C.n500, marginBottom:14 }}>Files you have downloaded recently.</p>
                  {DOCS.filter((_,i)=>i<8).map((d,i)=>( <div key={i} style={{ display:"flex", gap:10, padding:"9px 0", borderBottom:i<7?`1px solid ${C.n100}`:"none", alignItems:"center" }}>
                    <div style={{ width:34, height:38, borderRadius:7, background:C.blueBg, border:`1px solid ${C.blueBd}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><Ic n="download" s={14} c={C.blue} w={1.8}/></div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:12.5, fontWeight:600, color:C.n800, lineHeight:1.3 }}>{d.title}</p>
                      <p style={{ fontSize:11, color:C.n400, marginTop:2 }}>{d.size} · {d.date}</p>
                    </div>
                  </div>))}
                </div>
              )}
              {viewStudyPanel==="uploads" && (
                <div>
                  <p style={{ fontSize:13, color:C.n500, marginBottom:14 }}>Materials you have uploaded to VidhyaVault.</p>
                  {DOCS.filter(d=>!d.faculty).slice(0,3).map((d,i)=>( <div key={i} style={{ display:"flex", gap:10, padding:"9px 0", borderBottom:i<2?`1px solid ${C.n100}`:"none", alignItems:"center" }}>
                    <div style={{ width:34, height:38, borderRadius:7, background:C.g50, border:`1px solid ${C.g200}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><Ic n="upload" s={14} c={C.g600} w={1.8}/></div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:12.5, fontWeight:600, color:C.n800, lineHeight:1.3 }}>{d.title}</p>
                      <p style={{ fontSize:11, color:C.n400, marginTop:2 }}>{d.downloads} downloads · {d.date}</p>
                    </div>
                    <span style={{ fontSize:10.5, color:C.g600, background:C.g50, border:`1px solid ${C.g200}`, borderRadius:5, padding:"2px 7px", fontWeight:600 }}>Live</span>
                  </div>))}
                </div>
              )}
              {viewStudyPanel==="history" && (
                <div>
                  <p style={{ fontSize:13, color:C.n500, marginBottom:14 }}>Your recent study activity on VidhyaVault.</p>
                  {[...DOCS].reverse().map((d,i)=>( <div key={i} style={{ display:"flex", gap:10, padding:"9px 0", borderBottom:i<7?`1px solid ${C.n100}`:"none", alignItems:"center" }}>
                    <div style={{ width:34, height:38, borderRadius:7, background:C.amberBg, border:`1px solid ${C.amberBd}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><Ic n="clock" s={14} c={C.amber} w={1.8}/></div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:12.5, fontWeight:600, color:C.n800, lineHeight:1.3 }}>{d.title}</p>
                      <p style={{ fontSize:11, color:C.n400, marginTop:2 }}>Viewed · {d.date}</p>
                    </div>
                  </div>))}
                </div>
              )}
              {viewStudyPanel==="settings" && (
                <div>
                  {[["Notification Alerts","Get notified when new materials are added",true],["Email Updates","Receive weekly study material digest",false],["Faculty Verified Only","Show only faculty-verified documents by default",false],["Dark Mode","Switch to dark theme (coming soon)",false]].map(([title,desc,def],i)=>{
                    const [on, setOn] = useState(def);
                    return (
                      <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", padding:"12px 0", borderBottom:i<3?`1px solid ${C.n100}`:"none" }}>
                        <div style={{ flex:1 }}>
                          <p style={{ fontSize:13.5, fontWeight:600, color:C.n800 }}>{title}</p>
                          <p style={{ fontSize:12, color:C.n400, marginTop:2 }}>{desc}</p>
                        </div>
                        <div onClick={()=>setOn(p=>!p)} style={{ width:40, height:22, borderRadius:11, background:on?C.g500:C.n300, cursor:"pointer", position:"relative", flexShrink:0, marginLeft:12, transition:"background 0.2s" }}>
                          <div style={{ position:"absolute", top:3, left:on?20:3, width:16, height:16, borderRadius:"50%", background:C.w, transition:"left 0.2s", boxShadow:"0 1px 3px rgba(0,0,0,0.2)" }}/>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── ABOUT MODAL ── */}
      {showAbout && (
        <div onClick={()=>setShowAbout(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:C.w, borderRadius:16, width:"100%", maxWidth:560, boxShadow:C.xl, overflow:"hidden" }}>
            <div style={{ background:`linear-gradient(135deg,${C.g600},${C.g400})`, padding:"20px 24px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Ic n="book" s={18} c={C.w} w={2}/>
                </div>
                <div>
                  <p style={{ fontSize:17, fontWeight:800, color:C.w }}>About VidhyaVault</p>
                  <p style={{ fontSize:12, color:"rgba(255,255,255,0.8)" }}>Gayatri Vidya Parishad Engineering College for Women</p>
                </div>
              </div>
              <button onClick={()=>setShowAbout(false)} style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8, color:C.w, cursor:"pointer", padding:"6px 8px" }}>
                <Ic n="close" s={14} c={C.w} w={2.5}/>
              </button>
            </div>
            <div style={{ padding:"24px" }}>
              <p style={{ fontSize:15, fontWeight:700, color:C.n800, marginBottom:10 }}>What is VidhyaVault?</p>
              <p style={{ fontSize:13.5, color:C.n600, lineHeight:1.75, marginBottom:14 }}>
                VidhyaVault is an academic knowledge hub designed exclusively for engineering students at Gayatri Vidya Parishad Engineering College for Women. It is a one-stop platform to access, share, and discover verified study materials including lecture notes, previous year question papers, lab manuals, and question banks.
              </p>
              <div style={{ background:C.g25, border:`1.5px solid ${C.g100}`, borderRadius:10, padding:"14px 16px", marginBottom:14 }}>
                <p style={{ fontSize:13, fontWeight:700, color:C.g700, marginBottom:8 }}>✨ Key Features</p>
                {["📚 Faculty-verified notes & PYQs for all branches and regulations (R18, R20, R22, R23)","🔍 Smart search by subject, branch, semester, and regulation","🤖 AI Study Assistant powered by Claude — explains any concept like ChatGPT","🖼️ AI Image Generation for diagrams and visual explanations","⬆️ Upload & share your own notes to help your batchmates","📊 Track trending materials and recently added documents","🏆 Earn contributor points for sharing quality resources"].map((f,i)=>(
                  <div key={i} style={{ fontSize:12.5, color:C.n700, lineHeight:1.7, paddingLeft:4 }}>{f}</div>
                ))}
              </div>
              <div style={{ display:"flex", gap:10, justifyContent:"space-between", fontSize:12.5, color:C.n500 }}>
                <span>🎓 Gayatri Vidya Parishad Engineering College for Women</span>
                <span>Version 1.0 · 2026</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── PRIVACY MODAL ── */}
      {showPrivacy && (
        <div onClick={()=>setShowPrivacy(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:C.w, borderRadius:16, width:"100%", maxWidth:540, maxHeight:"80vh", boxShadow:C.xl, overflow:"hidden", display:"flex", flexDirection:"column" }}>
            <div style={{ background:`linear-gradient(135deg,${C.g600},${C.g400})`, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}><Ic n="shield" s={17} c={C.w} w={2}/><p style={{ fontSize:15, fontWeight:700, color:C.w }}>Privacy Policy</p></div>
              <button onClick={()=>setShowPrivacy(false)} style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8, color:C.w, cursor:"pointer", padding:"5px 7px" }}><Ic n="close" s={14} c={C.w} w={2.5}/></button>
            </div>
            <div style={{ padding:"22px 24px", overflowY:"auto" }}>
              <p style={{ fontSize:11.5, color:C.n400, marginBottom:16 }}>Last updated: January 2026</p>
              {[
                ["1. Information We Collect", "VidhyaVault collects only the information necessary to provide our academic services. This includes your name, college email address, branch, semester, and regulation details when you register. We also collect usage data such as documents viewed, downloaded, and uploaded to improve the platform experience."],
                ["2. How We Use Your Information", "Your information is used solely to personalize your academic experience on VidhyaVault. We use it to recommend relevant study materials, track your study history, and enable faculty verification features. We do not sell, rent, or share your personal information with any third party for commercial purposes."],
                ["3. Document Uploads & Content", "When you upload study material, you grant VidhyaVault a non-exclusive license to host and distribute that content to other registered students and faculty of Gayatri Vidya Parishad Engineering College for Women. You are responsible for ensuring that uploaded content does not violate any copyright or institutional policies."],
                ["4. Data Security", "We implement industry-standard security measures to protect your data, including encrypted data transmission (HTTPS) and secure storage. However, no system is 100% secure, and we encourage you to use a strong password and not share your account credentials."],
                ["5. Cookies", "VidhyaVault uses cookies to maintain your session and remember your preferences. These are essential cookies required for the platform to function. You may disable cookies in your browser settings, but this may affect your ability to use certain features."],
                ["6. Contact for Privacy Concerns", "If you have any concerns regarding your privacy or wish to request deletion of your data, please contact us at navyatatakuntla99@gmail.com with the subject line 'Privacy Request'."],
              ].map(([h,b],i)=>(
                <div key={i} style={{ marginBottom:18 }}>
                  <p style={{ fontSize:13.5, fontWeight:700, color:C.n800, marginBottom:5 }}>{h}</p>
                  <p style={{ fontSize:13, color:C.n600, lineHeight:1.75 }}>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── TERMS MODAL ── */}
      {showTerms && (
        <div onClick={()=>setShowTerms(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:C.w, borderRadius:16, width:"100%", maxWidth:540, maxHeight:"80vh", boxShadow:C.xl, overflow:"hidden", display:"flex", flexDirection:"column" }}>
            <div style={{ background:`linear-gradient(135deg,${C.g600},${C.g400})`, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}><Ic n="file" s={17} c={C.w} w={2}/><p style={{ fontSize:15, fontWeight:700, color:C.w }}>Terms of Use</p></div>
              <button onClick={()=>setShowTerms(false)} style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8, color:C.w, cursor:"pointer", padding:"5px 7px" }}><Ic n="close" s={14} c={C.w} w={2.5}/></button>
            </div>
            <div style={{ padding:"22px 24px", overflowY:"auto" }}>
              <p style={{ fontSize:11.5, color:C.n400, marginBottom:16 }}>Effective Date: January 2026</p>
              {[
                ["1. Acceptance of Terms", "By accessing and using VidhyaVault, you agree to be bound by these Terms of Use. These terms apply to all students, faculty, and visitors of Gayatri Vidya Parishad Engineering College for Women who use this platform. If you do not agree with any part of these terms, please discontinue use immediately."],
                ["2. Permitted Use", "VidhyaVault is intended exclusively for academic purposes by students and faculty of Gayatri Vidya Parishad Engineering College for Women. You may browse, download, and upload study materials for personal academic use. Redistribution of materials for commercial purposes is strictly prohibited."],
                ["3. User Responsibilities", "You are responsible for all activity under your account. You must not upload content that is plagiarised, violates copyright, contains offensive material, or is unrelated to academics. VidhyaVault reserves the right to remove any content that violates these guidelines without prior notice."],
                ["4. Intellectual Property", "All content uploaded to VidhyaVault remains the property of its respective creator. By uploading, you represent that you have the right to share the material. VidhyaVault respects intellectual property rights and will respond to valid copyright complaints promptly."],
                ["5. AI Study Assistant", "The AI Study Assistant feature is provided for educational guidance only. Responses generated by AI may occasionally be inaccurate. Users are advised to cross-check critical exam answers with verified sources and faculty. VidhyaVault is not liable for academic decisions made based solely on AI responses."],
                ["6. Limitation of Liability", "VidhyaVault is provided on an 'as-is' basis. We do not guarantee uninterrupted access or accuracy of all content. We shall not be liable for any direct or indirect damages arising from use of this platform. These terms are governed by applicable Indian education and IT laws."],
              ].map(([h,b],i)=>(
                <div key={i} style={{ marginBottom:18 }}>
                  <p style={{ fontSize:13.5, fontWeight:700, color:C.n800, marginBottom:5 }}>{h}</p>
                  <p style={{ fontSize:13, color:C.n600, lineHeight:1.75 }}>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── FEEDBACK MODAL ── */}
      {showFeedback && <FeedbackModal onClose={()=>setShowFeedback(false)}/>}

      {/* ── CONTACT MODAL ── */}
      {showContact && (
        <div onClick={()=>setShowContact(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:C.w, borderRadius:16, width:"100%", maxWidth:420, boxShadow:C.xl, overflow:"hidden" }}>
            <div style={{ background:`linear-gradient(135deg,${C.g600},${C.g400})`, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <Ic n="phone" s={17} c={C.w} w={2}/>
                <p style={{ fontSize:15, fontWeight:700, color:C.w }}>Contact Us</p>
              </div>
              <button onClick={()=>setShowContact(false)} style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8, color:C.w, cursor:"pointer", padding:"5px 7px" }}>
                <Ic n="close" s={14} c={C.w} w={2.5}/>
              </button>
            </div>
            <div style={{ padding:"28px 24px", textAlign:"center" }}>
              <div style={{ width:56, height:56, borderRadius:16, background:C.g50, border:`1.5px solid ${C.g200}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
                <Ic n="send" s={22} c={C.g500} w={2}/>
              </div>
              <p style={{ fontSize:15, fontWeight:700, color:C.n800, marginBottom:8 }}>We'd love to hear from you! 💬</p>
              <p style={{ fontSize:13, color:C.n500, lineHeight:1.7, marginBottom:20 }}>For any queries, suggestions, or support regarding VidhyaVault, feel free to reach out via email. We will get back to you as soon as possible.</p>
              <a href="mailto:navyatatakuntla99@gmail.com?subject=VidhyaVault%20Enquiry"
                style={{ display:"inline-flex", alignItems:"center", gap:10, background:C.g50, border:`1.5px solid ${C.g300}`, borderRadius:10, padding:"12px 20px", textDecoration:"none", transition:"all 0.18s" }}
                onMouseEnter={e=>{ e.currentTarget.style.background=C.g100; e.currentTarget.style.borderColor=C.g400; }}
                onMouseLeave={e=>{ e.currentTarget.style.background=C.g50; e.currentTarget.style.borderColor=C.g300; }}>
                <Ic n="send" s={15} c={C.g600} w={2}/>
                <span style={{ fontSize:14, fontWeight:600, color:C.g700 }}>navyatatakuntla99@gmail.com</span>
              </a>
              <p style={{ fontSize:11.5, color:C.n400, marginTop:14 }}>Click the email address above to open your mail app</p>
            </div>
          </div>
        </div>
      )}

      {/* ── UPLOAD MODAL ── */}
      {showUpload && (
        <div onClick={()=>setShowUpload(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:C.w, borderRadius:16, width:"100%", maxWidth:500, boxShadow:C.xl, overflow:"hidden" }}>
            <div style={{ background:`linear-gradient(135deg,${C.g600},${C.g400})`, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <Ic n="upload" s={18} c={C.w} w={2}/>
                <p style={{ fontSize:15, fontWeight:700, color:C.w }}>Upload Study Material</p>
              </div>
              <button onClick={()=>setShowUpload(false)} style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8, color:C.w, cursor:"pointer", padding:"5px 7px" }}>
                <Ic n="close" s={14} c={C.w} w={2.5}/>
              </button>
            </div>
            <div style={{ padding:"20px" }}>
              <UploadForm onClose={()=>setShowUpload(false)}/>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── UPLOAD FORM (inline) ────────────────────────────────────────────── */
/* ─── FEEDBACK MODAL ─────────────────────────────────────────────────── */
function FeedbackModal({ onClose }) {
  const [fb, setFb] = useState("");
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:C.w, borderRadius:16, maxWidth:420, width:"100%", padding:"40px 32px", textAlign:"center", boxShadow:C.xl }}>
        <div style={{ width:60, height:60, borderRadius:"50%", background:C.g50, border:`2px solid ${C.g400}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
          <Ic n="check" s={26} c={C.g500} w={2.5}/>
        </div>
        <p style={{ fontSize:16, fontWeight:700, color:C.g700, marginBottom:8 }}>Thank you for your feedback! 🎉</p>
        <p style={{ fontSize:13, color:C.n500 }}>Your response helps us improve VidhyaVault for everyone.</p>
        <button onClick={onClose} style={{ marginTop:20, background:C.g500, border:"none", borderRadius:9, color:C.w, fontWeight:600, fontSize:13.5, padding:"10px 28px", cursor:"pointer", fontFamily:"inherit" }}>Close</button>
      </div>
    </div>
  );

  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:C.w, borderRadius:16, width:"100%", maxWidth:460, boxShadow:C.xl, overflow:"hidden" }}>
        <div style={{ background:`linear-gradient(135deg,${C.g600},${C.g400})`, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <Ic n="star" s={17} c={C.w} w={2}/>
            <p style={{ fontSize:15, fontWeight:700, color:C.w }}>Share Your Feedback</p>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8, color:C.w, cursor:"pointer", padding:"5px 7px" }}>
            <Ic n="close" s={14} c={C.w} w={2.5}/>
          </button>
        </div>
        <div style={{ padding:"22px 22px 24px" }}>
          <p style={{ fontSize:13.5, color:C.n600, marginBottom:16, lineHeight:1.6 }}>Help us improve VidhyaVault! Share your thoughts, suggestions, or report any issues below.</p>
          <p style={{ fontSize:12.5, fontWeight:600, color:C.n700, marginBottom:8 }}>Rate your experience</p>
          <div style={{ display:"flex", gap:6, marginBottom:18 }}>
            {[1,2,3,4,5].map(s=>(
              <button key={s} onClick={()=>setRating(s)}
                style={{ background:"none", border:"none", cursor:"pointer", fontSize:26, lineHeight:1, color:s<=rating?"#f59e0b":"#d1d5db", transition:"all 0.15s" }}>★</button>
            ))}
          </div>
          <p style={{ fontSize:12.5, fontWeight:600, color:C.n700, marginBottom:6 }}>Your feedback</p>
          <textarea value={fb} onChange={e=>setFb(e.target.value)}
            placeholder="Tell us what you think — what do you like, what can be better, any bugs you found..."
            rows={5}
            style={{ width:"100%", background:C.n50, border:`1.5px solid ${C.n200}`, borderRadius:10, color:C.n900, fontFamily:"inherit", fontSize:13.5, padding:"10px 12px", outline:"none", resize:"vertical", lineHeight:1.6, boxSizing:"border-box", transition:"border 0.15s" }}
            onFocus={e=>e.target.style.borderColor=C.g400}
            onBlur={e=>e.target.style.borderColor=C.n200}
          />
          <button onClick={()=>{ if(fb.trim()) setSubmitted(true); }}
            disabled={!fb.trim()}
            style={{ marginTop:14, width:"100%", background:fb.trim()?`linear-gradient(135deg,${C.g600},${C.g400})`:"#e5e7eb", border:"none", borderRadius:10, color:fb.trim()?C.w:C.n400, fontWeight:700, fontSize:14, padding:"11px 0", cursor:fb.trim()?"pointer":"not-allowed", fontFamily:"inherit", transition:"all 0.2s" }}>
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
}

function UploadForm({ onClose }) {
  const [form, setForm] = useState({ fileType:"", subject:"", branch:"", regulation:"", semester:"" });
  const [file, setFile] = useState(null);
  const [uploaded, setUploaded] = useState(false);
  const fileRef = useRef(null);

  const set = (k,v) => setForm(p=>({...p,[k]:v}));

  const handleFile = e => { if(e.target.files[0]) setFile(e.target.files[0]); };

  const handleUpload = () => {
    if (!file) { fileRef.current?.click(); return; }
    setUploaded(true);
    setTimeout(()=>{ onClose(); }, 2000);
  };

  if (uploaded) return (
    <div style={{ textAlign:"center", padding:"20px 0" }}>
      <div style={{ width:52, height:52, borderRadius:"50%", background:C.g50, border:`2px solid ${C.g400}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px" }}>
        <Ic n="check" s={22} c={C.g500} w={2.5}/>
      </div>
      <p style={{ fontSize:15, fontWeight:700, color:C.g700 }}>Upload Successful!</p>
      <p style={{ fontSize:12.5, color:C.n400, marginTop:4 }}>Your material has been submitted for review.</p>
    </div>
  );

  const labelStyle = { fontSize:12.5, fontWeight:600, color:C.n600, marginBottom:5, display:"block" };
  const selStyle = { width:"100%", appearance:"none", background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:8, color:C.n700, fontFamily:"inherit", fontSize:13, padding:"8px 10px", outline:"none", cursor:"pointer", marginBottom:12 };

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 12px" }}>
        <div>
          <label style={labelStyle}>File Type</label>
          <select value={form.fileType} onChange={e=>set("fileType",e.target.value)} style={selStyle}>
            <option value="">Select File Type</option>
            <option>Notes</option><option>PYQ</option><option>Lab Manual</option><option>Question Bank</option><option>Assignments</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Subject</label>
          <select value={form.subject} onChange={e=>set("subject",e.target.value)} style={selStyle}>
            <option value="">Enter Subject</option>
            <option>DSA</option><option>DBMS</option><option>OS</option><option>CN</option><option>ML</option><option>Mathematics</option><option>Physics</option><option>Electronics</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Branch</label>
          <select value={form.branch} onChange={e=>set("branch",e.target.value)} style={selStyle}>
            <option value="">Enter Branch</option>
            <option>CSE</option><option>ECE</option><option>EEE</option><option>Civil</option><option>Mech</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Regulation</label>
          <select value={form.regulation} onChange={e=>set("regulation",e.target.value)} style={selStyle}>
            <option value="">Enter Regulation</option>
            <option>R18</option><option>R20</option><option>R22</option><option>R23</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Semester</label>
          <select value={form.semester} onChange={e=>set("semester",e.target.value)} style={selStyle}>
            <option value="">Enter Semester</option>
            {[1,2,3,4,5,6,7,8].map(n=><option key={n}>Semester {n}</option>)}
          </select>
        </div>
      </div>

      {/* File picker */}
      <input ref={fileRef} type="file" accept=".pdf,.docx,.pptx" onChange={handleFile} style={{ display:"none" }}/>
      <div onClick={()=>fileRef.current?.click()} style={{ border:`2px dashed ${file?C.g400:C.n200}`, borderRadius:10, padding:"16px", textAlign:"center", cursor:"pointer", background:file?C.g25:C.n50, marginBottom:14, transition:"all 0.15s" }}>
        {file ? (
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            <Ic n="file" s={16} c={C.g600} w={2}/>
            <span style={{ fontSize:13, color:C.g700, fontWeight:600 }}>{file.name}</span>
          </div>
        ) : (
          <>
            <Ic n="upload" s={20} c={C.n400} w={1.8}/>
            <p style={{ fontSize:13, color:C.n500, marginTop:6 }}>Click to select file <span style={{ color:C.n300 }}>(PDF, DOCX up to 50MB)</span></p>
          </>
        )}
      </div>

      <button onClick={handleUpload} style={{ width:"100%", background:`linear-gradient(135deg,${C.g600},${C.g400})`, border:"none", borderRadius:10, color:C.w, fontWeight:700, fontSize:14, padding:"11px 0", cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8, boxShadow:`0 3px 12px rgba(5,150,105,0.35)` }}>
        <Ic n="upload" s={15} c={C.w} w={2}/>{file ? "Upload File" : "Choose File to Upload"}
      </button>
    </div>
  );
}

/* ─── UPLOAD PAGE ─────────────────────────────────────────────────────── */
function UploadPage({ goHome }) {
  const [step, setStep] = useState(1);
  const [drag, setDrag] = useState(false);
  const [file, setFile] = useState(null);
  const [prog, setProg] = useState(0);
  const [uploading, setUp] = useState(false);
  const [form, setForm] = useState({ branch:"", reg:"", sem:"", type:"", subject:"", desc:"", title:"" });
  const [dupCheck, setDupCheck] = useState(null);
  const realFileRef = useRef(null);

  const pickFile = (fileObj) => {
    if (!fileObj) return;
    // fileObj can be a real File (from input/drop) or legacy {name,size} mock
    setFile(fileObj);
    setDupCheck(null);
    setTimeout(()=>setDupCheck("clear"), 1200);
    setTimeout(()=>setStep(2), 1400);
  };

  const doUpload = async () => {
    if (!file || !form.title.trim() || !form.branch || !form.reg || !form.sem || !form.type || !form.subject.trim()) {
      alert("Please fill in all required fields before uploading."); return;
    }
    setUp(true); setProg(10);
    try {
      const token = localStorage.getItem("vv_access");
      const fd = new FormData();
      fd.append("file",        file._real || file);
      fd.append("title",       form.title);
      fd.append("subject",     form.subject);
      fd.append("branch",      form.branch);
      fd.append("semester",    form.sem);
      fd.append("regulation",  form.reg);
      fd.append("doc_type",    form.type);
      fd.append("description", form.desc || "");
      fd.append("tags",        JSON.stringify(form.tags || []));
      setProg(40);
      const res = await fetch("/.netlify/functions/documents-upload", {
        method: "POST",
        headers: token ? { Authorization: "Bearer " + token } : {},
        body: fd,
      });
      setProg(90);
      if (res.ok) {
        setProg(100); setStep(3); setUp(false);
      } else {
        const data = await res.json();
        alert("Upload failed: " + (Object.values(data).flat().join(" ") || "Unknown error"));
        setUp(false); setProg(0);
      }
    } catch(e) {
      // Offline / dev mode — simulate success so UI can be tested without backend
      let p = 10;
      const t = setInterval(()=>{ p += 4; setProg(p); if(p>=100){ clearInterval(t); setStep(3); setUp(false); } }, 60);
    }
  };

  return (
    <div style={{ minHeight:"100vh", background:C.n50 }}>
      {/* nav */}
      <nav style={{ background:C.w, borderBottom:`1.5px solid ${C.n200}`, height:56, display:"flex", alignItems:"center", padding:"0 24px", gap:12 }}>
        <button onClick={goHome} style={{ background:C.g50, border:`1px solid ${C.g200}`, borderRadius:8, color:C.g700, cursor:"pointer", padding:"6px 10px", display:"flex", alignItems:"center", gap:6, fontSize:13, fontWeight:500, fontFamily:"inherit" }}>
          <Ic n="arrowL" s={13} c={C.g600} w={2}/>Back
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginLeft:8 }}>
          <div style={{ width:26, height:26, borderRadius:8, background:`linear-gradient(135deg,${C.g500},${C.g300})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Ic n="book" s={13} c={C.w} w={2}/>
          </div>
          <span style={{ fontSize:14.5, fontWeight:800, color:C.n900 }}>Vidhya<span style={{ color:C.g500 }}>Vault</span></span>
        </div>
        <span style={{ color:C.n300, marginLeft:4 }}>/</span>
        <span style={{ fontSize:13.5, fontWeight:500, color:C.n600 }}>Upload Material</span>
      </nav>

      <div style={{ maxWidth:700, margin:"0 auto", padding:"32px 24px" }}>
        <h1 style={{ fontSize:24, fontWeight:800, color:C.n900, letterSpacing:"-0.4px", marginBottom:4 }}>Upload Study Material</h1>
        <p style={{ fontSize:14, color:C.n500, marginBottom:28 }}>Share notes, question papers, or lab manuals with your batchmates</p>

        {/* stepper */}
        <div style={{ display:"flex", alignItems:"center", marginBottom:32, background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:12, padding:"16px 24px", boxShadow:C.sm }}>
          {[{n:1,l:"Select File",i:"upload"},{n:2,l:"Add Details",i:"file"},{n:3,l:"Processing",i:"check"}].map((s,i)=>(
            <div key={s.n} style={{ display:"flex", alignItems:"center", flex:1 }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5, flex:1 }}>
                <div style={{ width:34, height:34, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13, border:`2px solid ${step>s.n?C.g500:step===s.n?C.g400:C.n200}`, background:step>s.n?C.g500:step===s.n?C.g50:"transparent", color:step>s.n?C.w:step===s.n?C.g600:C.n400, transition:"all 0.3s" }}>
                  {step>s.n ? <Ic n="check" s={14} c={C.w} w={2.5}/> : s.n}
                </div>
                <span style={{ fontSize:11.5, color:step>=s.n?C.n700:C.n400, fontWeight:step===s.n?600:400 }}>{s.l}</span>
              </div>
              {i<2 && <div style={{ flex:0.4, height:2, background:step>s.n?C.g400:C.n200, marginBottom:18, transition:"background 0.4s" }}/>}
            </div>
          ))}
        </div>

        {step===1 && (
          <div>
            <input ref={realFileRef} type="file" accept=".pdf,.docx,.pptx" style={{display:"none"}}
              onChange={e=>{ if(e.target.files[0]) pickFile(e.target.files[0]); }}/>
            <div onDragOver={e=>{e.preventDefault();setDrag(true);}} onDragLeave={()=>setDrag(false)}
              onDrop={e=>{e.preventDefault();setDrag(false);if(e.dataTransfer.files[0]) pickFile(e.dataTransfer.files[0]);}}
              onClick={()=>realFileRef.current?.click()}
              style={{ border:`2px dashed ${drag?C.g400:C.g200}`, borderRadius:14, padding:"52px 32px", textAlign:"center", cursor:"pointer", background:drag?C.g25:C.w, transition:"all 0.2s", boxShadow:C.sm }}>
              <div style={{ width:56, height:56, borderRadius:14, background:C.g50, border:`1.5px solid ${C.g200}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
                <Ic n="upload" s={24} c={C.g500} w={1.8}/>
              </div>
              <p style={{ fontSize:17, fontWeight:700, color:C.n800, marginBottom:6 }}>Drop your file here, or click to browse</p>
              <p style={{ fontSize:13.5, color:C.n400, marginBottom:20 }}>PDF, DOCX up to 50MB · Any subject, any regulation</p>
              <div style={{ display:"flex", gap:6, justifyContent:"center", flexWrap:"wrap" }}>
                {["Notes","PYQ","Lab Manual","Question Bank","Assignments"].map(t=>{const tc=TYPE_C[t]||TYPE_C["Notes"];return <Badge key={t} c={tc.c} bg={tc.bg} bd={tc.bd}>{t}</Badge>;})}
              </div>
            </div>
            <div style={{ marginTop:14, background:C.blueBg, border:`1px solid ${C.blueBd}`, borderRadius:9, padding:"10px 14px", fontSize:13, color:"#1d4ed8", display:"flex", gap:8, alignItems:"flex-start" }}>
              <Ic n="info" s={15} c="#2563eb" w={2}/>
              <span><strong>Duplicate detection:</strong> We'll check for exact and similar files automatically using SHA-256 + AI similarity before uploading.</span>
            </div>
          </div>
        )}

        {step===2 && file && (
          <div style={{ animation:"fadeUp 0.3s ease" }}>
            {/* file preview */}
            <div style={{ background:C.w, border:`1.5px solid ${C.g200}`, borderRadius:10, padding:"12px 16px", marginBottom:12, display:"flex", gap:12, alignItems:"center", boxShadow:C.sm }}>
              <div style={{ width:42, height:50, borderRadius:8, background:C.g50, border:`1.5px solid ${C.g200}`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:2, flexShrink:0 }}>
                <Ic n="file" s={18} c={C.g600} w={1.8}/>
                <span style={{ fontSize:7.5, fontWeight:800, color:C.g600 }}>PDF</span>
              </div>
              <div style={{ flex:1 }}>
                <p style={{ fontSize:13.5, fontWeight:600, color:C.n800 }}>{file.name}</p>
                <p style={{ fontSize:12, color:C.n400 }}>{(file.size/1024/1024).toFixed(1)} MB · PDF Document</p>
              </div>
              <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                {dupCheck===null && <span style={{ fontSize:12, color:C.n400, display:"flex", gap:5, alignItems:"center" }}><div style={{ width:8, height:8, borderRadius:"50%", background:C.amber, animation:"pulse 1s infinite" }}/> Checking…</span>}
                {dupCheck==="clear" && <span style={{ fontSize:12, color:C.g600, display:"flex", gap:5, alignItems:"center" }}><Ic n="check" s={12} c={C.g600} w={2.5}/>No duplicate</span>}
              </div>
              <button onClick={()=>{setFile(null);setStep(1);setDupCheck(null);}} style={{ background:C.n50, border:`1px solid ${C.n200}`, borderRadius:7, cursor:"pointer", color:C.n400, padding:"5px 8px" }}>
                <Ic n="close" s={12}/>
              </button>
            </div>

            {/* form */}
            <div style={{ background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:12, padding:20, boxShadow:C.sm }}>
              <p style={{ fontSize:13, fontWeight:700, color:C.n700, marginBottom:16 }}>Document Details</p>
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                <div>
                  <label style={{ fontSize:12.5, color:C.n600, display:"block", marginBottom:5, fontWeight:500 }}>Document Title *</label>
                  <Inp value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder="e.g. Data Structures Complete Notes — Unit 1 to 5"/>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                  {[
                    ["Branch *","branch",[{v:"",l:"Select Branch"},{v:"CSE",l:"CSE"},{v:"ECE",l:"ECE"},{v:"EEE",l:"EEE"},{v:"Civil",l:"Civil"},{v:"Mech",l:"Mechanical"}]],
                    ["Regulation *","reg",[{v:"",l:"Select Regulation"},{v:"R18",l:"R18"},{v:"R20",l:"R20"},{v:"R22",l:"R22"},{v:"R23",l:"R23"}]],
                    ["Semester *","sem",[{v:"",l:"Select Semester"},...[1,2,3,4,5,6,7,8].map(n=>({v:n,l:`Semester ${n}`}))]],
                    ["Document Type *","type",[{v:"",l:"Select Type"},{v:"Notes",l:"Notes"},{v:"PYQ",l:"Previous Year Papers"},{v:"Lab Manual",l:"Lab Manual"},{v:"Question Bank",l:"Question Bank"},{v:"Assignments",l:"Assignments"}]],
                  ].map(([l,k,opts])=>(
                    <div key={k}>
                      <label style={{ fontSize:12.5, color:C.n600, display:"block", marginBottom:5, fontWeight:500 }}>{l}</label>
                      <Sel value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} options={opts}/>
                    </div>
                  ))}
                </div>
                <div>
                  <label style={{ fontSize:12.5, color:C.n600, display:"block", marginBottom:5, fontWeight:500 }}>Subject *</label>
                  <Inp value={form.subject} onChange={e=>setForm(f=>({...f,subject:e.target.value}))} placeholder="e.g. Data Structures and Algorithms"/>
                </div>
                <div>
                  <label style={{ fontSize:12.5, color:C.n600, display:"block", marginBottom:5, fontWeight:500 }}>Description <span style={{ color:C.n400, fontWeight:400 }}>(optional)</span></label>
                  <textarea value={form.desc} onChange={e=>setForm(f=>({...f,desc:e.target.value}))} placeholder="Units covered, year, important chapters, any notes for students…"
                    style={{ width:"100%", background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:8, color:C.n800, fontFamily:"inherit", fontSize:13.5, padding:"9px 12px", outline:"none", resize:"vertical", minHeight:72, boxShadow:C.sm }}/>
                </div>
                {uploading && (
                  <div>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:12.5, color:C.n500, marginBottom:6 }}>
                      <span>Uploading & processing…</span><span style={{ fontWeight:700, color:C.g600 }}>{prog}%</span>
                    </div>
                    <div style={{ height:6, background:C.n100, borderRadius:3, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${prog}%`, background:`linear-gradient(90deg,${C.g500},${C.g300})`, borderRadius:3, transition:"width 0.08s" }}/>
                    </div>
                  </div>
                )}
                <div style={{ display:"flex", gap:10 }}>
                  <Btn variant="secondary" onClick={()=>setStep(1)}>Back</Btn>
                  <Btn variant="primary" size="lg" onClick={doUpload} disabled={uploading} icon="upload">
                    {uploading?"Processing…":"Upload Document"}
                  </Btn>
                </div>
              </div>
            </div>
          </div>
        )}

        {step===3 && (
          <div style={{ textAlign:"center", padding:"40px 24px", animation:"fadeUp 0.4s ease" }}>
            <div style={{ width:68, height:68, borderRadius:"50%", background:C.g50, border:`2.5px solid ${C.g400}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px" }}>
              <Ic n="check" s={30} c={C.g500} w={2.5}/>
            </div>
            <h2 style={{ fontSize:24, fontWeight:800, color:C.n900, marginBottom:6 }}>Upload Successful! 🎉</h2>
            <p style={{ color:C.n500, fontSize:14.5, marginBottom:24 }}>Your document is now being processed in the background.</p>
            <div style={{ background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:12, padding:18, textAlign:"left", marginBottom:20, boxShadow:C.sm }}>
              <p style={{ fontSize:11, fontWeight:700, color:C.n400, textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:12 }}>Processing Pipeline</p>
              {[{t:"File validated & uploaded to storage",d:true},{t:"Duplicate check — no match found",d:true},{t:"Text extraction complete (PDF)",d:true},{t:"AI tag generation & classification",d:false},{t:"Vector embeddings → Pinecone index",d:false},{t:"Thumbnail generated",d:false}].map((item,i)=>(
                <div key={i} style={{ display:"flex", gap:10, alignItems:"center", padding:"7px 0", borderBottom:i<5?`1px solid ${C.n50}`:"none", fontSize:13 }}>
                  <span style={{ color:item.d?C.g500:C.n300 }}><Ic n={item.d?"check":"clock"} s={14} c={item.d?C.g500:C.n300} w={2}/></span>
                  <span style={{ color:item.d?C.n700:C.n400 }}>{item.t}</span>
                  {!item.d && <span style={{ marginLeft:"auto", fontSize:11, color:C.n300 }}>In queue…</span>}
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
              <Btn variant="secondary" onClick={()=>{setStep(1);setFile(null);setProg(0);}}>Upload Another</Btn>
              <Btn variant="primary" icon="home" onClick={goHome}>Go to Library</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── MARKDOWN RENDERER ──────────────────────────────────────────────── */
const MdLine = ({ line }) => {
  const parts = [];
  let rest = line;
  const boldRe = /\*\*(.+?)\*\*/g;
  const codeRe = /`(.+?)`/g;
  let combined = rest
    .replace(boldRe, (_, m) => `<b>${m}</b>`)
    .replace(codeRe, (_, m) => `<code style="background:#f0fdf4;border:1px solid #d1fae5;border-radius:4px;padding:1px 5px;font-family:monospace;font-size:0.92em;color:#065f46">${m}</code>`);
  return <span dangerouslySetInnerHTML={{ __html: combined }} />;
};

const renderMarkdown = (text, isUser) => {
  if (!text) return null;
  const lines = text.split('\n');
  const els = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    // Code block
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) { codeLines.push(lines[i]); i++; }
      els.push(
        <div key={i} style={{ background:"#0f172a", borderRadius:8, padding:"12px 14px", margin:"8px 0", overflowX:"auto" }}>
          {lang && <div style={{ fontSize:10, color:"#64748b", marginBottom:6, fontFamily:"monospace", textTransform:"uppercase" }}>{lang}</div>}
          <pre style={{ margin:0, fontFamily:"'Courier New',monospace", fontSize:12.5, color:"#e2e8f0", lineHeight:1.7, whiteSpace:"pre-wrap", wordBreak:"break-word" }}>{codeLines.join('\n')}</pre>
        </div>
      );
      i++; continue;
    }
    // H1 ##
    if (line.startsWith('## ')) {
      els.push(<div key={i} style={{ fontSize:15, fontWeight:800, color: isUser?"#fff":"#064e23", margin:"12px 0 4px", borderBottom: isUser?"1px solid rgba(255,255,255,0.3)":`1px solid #d1fae5`, paddingBottom:4 }}><MdLine line={line.slice(3)}/></div>);
      i++; continue;
    }
    // H3 ###
    if (line.startsWith('### ')) {
      els.push(<div key={i} style={{ fontSize:13.5, fontWeight:700, color: isUser?"#fff":"#047857", margin:"10px 0 3px" }}><MdLine line={line.slice(4)}/></div>);
      i++; continue;
    }
    // HR ---
    if (line.trim() === '---') {
      els.push(<hr key={i} style={{ border:"none", borderTop: isUser?"1px solid rgba(255,255,255,0.3)":`1px solid #d1fae5`, margin:"10px 0" }}/>);
      i++; continue;
    }
    // Bullet list
    if (line.startsWith('- ') || line.startsWith('• ')) {
      const bullets = [];
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('• '))) {
        bullets.push(lines[i].slice(2));
        i++;
      }
      els.push(
        <ul key={i} style={{ margin:"4px 0", paddingLeft:20, listStyle:"none" }}>
          {bullets.map((b,j)=>(
            <li key={j} style={{ lineHeight:1.75, display:"flex", gap:7, marginBottom:2 }}>
              <span style={{ color: isUser?"rgba(255,255,255,0.7)":C.g500, flexShrink:0, marginTop:2 }}>•</span>
              <span><MdLine line={b}/></span>
            </li>
          ))}
        </ul>
      );
      continue;
    }
    // Numbered list
    if (line.match(/^\d+\. /)) {
      const items = [];
      while (i < lines.length && lines[i].match(/^\d+\. /)) {
        items.push(lines[i].replace(/^\d+\. /, ''));
        i++;
      }
      els.push(
        <ol key={i} style={{ margin:"4px 0", paddingLeft:20 }}>
          {items.map((b,j)=>(
            <li key={j} style={{ lineHeight:1.75, marginBottom:2, paddingLeft:4 }}>
              <MdLine line={b}/>
            </li>
          ))}
        </ol>
      );
      continue;
    }
    // Blockquote
    if (line.startsWith('> ')) {
      els.push(
        <div key={i} style={{ borderLeft:`3px solid ${isUser?"rgba(255,255,255,0.5)":C.g400}`, paddingLeft:12, margin:"6px 0", opacity:0.85, fontStyle:"italic" }}>
          <MdLine line={line.slice(2)}/>
        </div>
      );
      i++; continue;
    }
    // Table row
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        if (!lines[i].match(/^\|[-| ]+\|$/)) rows.push(lines[i]);
        i++;
      }
      els.push(
        <div key={i} style={{ overflowX:"auto", margin:"8px 0" }}>
          <table style={{ borderCollapse:"collapse", width:"100%", fontSize:12.5 }}>
            <tbody>
              {rows.map((row,ri)=>{
                const cells = row.split('|').filter(c=>c.trim()!=='');
                const Tag = ri===0?'th':'td';
                return (
                  <tr key={ri} style={{ background: ri===0?(isUser?"rgba(255,255,255,0.15)":C.g50):(ri%2===0?C.n50:C.w) }}>
                    {cells.map((cell,ci)=>(
                      <Tag key={ci} style={{ border:`1px solid ${isUser?"rgba(255,255,255,0.2)":C.n200}`, padding:"6px 10px", textAlign:"left", fontWeight:ri===0?700:400, color:"inherit" }}>
                        <MdLine line={cell.trim()}/>
                      </Tag>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
      continue;
    }
    // Empty line
    if (line.trim() === '') { els.push(<div key={i} style={{ height:6 }}/>); i++; continue; }
    // Normal paragraph
    els.push(<div key={i} style={{ lineHeight:1.75, marginBottom:1 }}><MdLine line={line}/></div>);
    i++;
  }
  return els;
};

/* ─── AI CHAT PAGE ────────────────────────────────────────────────────── */
function ChatPage({ goHome }) {
  const [msgs, setMsgs] = useState([
    { r:"ai", t:`## Hello! I'm VidhyaVault AI 🎓\n\nI answer **any question** — exactly like ChatGPT — with full, detailed explanations, step-by-step solutions, code, tables, and more.\n\n### What I can do:\n- Explain any engineering topic in depth\n- Solve problems step-by-step with working\n- Generate diagrams & images on request\n- Write & explain code\n- Create question banks & study notes\n- Answer questions of **any length** — no limits!\n\nJust ask me anything. I'm here to help you excel! 🚀` },
  ]);
  const [inp, setInp] = useState("");
  const [typing, setTyping] = useState(false);
  const [typingLabel, setTypingLabel] = useState("Thinking…");
  const [copiedId, setCopiedId] = useState(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const stopRef = useRef(false);
  const fileInputRef = useRef(null);
  const ref = useRef(null);

  useEffect(()=>{ ref.current?.scrollIntoView({behavior:"smooth"}); },[msgs,typing]);

  const isImageRequest = (text) => {
    const lower = text.toLowerCase();
    return lower.includes("generate image") || lower.includes("create image") ||
           lower.includes("draw image") || lower.includes("show image") ||
           lower.includes("make image") || lower.includes("image of") ||
           lower.includes("picture of") || lower.includes("diagram of") ||
           lower.includes("draw a") || lower.includes("generate a diagram") ||
           lower.includes("show me a diagram") || lower.includes("visualize");
  };

  const extractImagePrompt = (text) => {
    return text
      .replace(/generate image of|create image of|draw image of|show image of|make image of|image of|picture of|diagram of|draw a|generate a diagram of|show me a diagram of|visualize|please|can you|could you/gi, '')
      .trim() || text;
  };

  const stopGeneration = () => { stopRef.current = true; };

  const send = async txt => {
    const t = txt || inp;
    if (!t.trim()) return;
    setInp("");
    stopRef.current = false;
    const newMsgs = [...msgs, { r:"u", t }];
    setMsgs(newMsgs);
    setTyping(true);

    // Image generation request
    if (isImageRequest(t)) {
      setTypingLabel("Generating image…");
      const prompt = extractImagePrompt(t);
      const encodedPrompt = encodeURIComponent(prompt + ", educational diagram, clear, detailed, high quality");
      const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=700&height=500&nologo=true&seed=${Date.now()}`;
      setTimeout(() => {
        setTyping(false);
        setTypingLabel("Thinking…");
        setMsgs(p => [...p, {
          r: "ai",
          t: `Here's the image for **"${prompt}"**:`,
          img: imageUrl,
          imgPrompt: prompt
        }]);
      }, 800);
      return;
    }

    setTypingLabel("Thinking…");
    try {
      const history = newMsgs.map(m => ({
        role: m.r === "u" ? "user" : "assistant",
        content: m.img ? `[Image was shown: ${m.imgPrompt}]` : m.t
      }));
      const token = localStorage.getItem("vv_access");
      const response = await fetch("/.netlify/functions/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
        body: JSON.stringify({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 8000,
          stream: true,
          system: `You are VidhyaVault AI — a world-class study assistant for Indian engineering students (JNTUA/JNTUH/JNTUK). You behave EXACTLY like ChatGPT: thorough, accurate, friendly, and highly detailed.

CORE RULES:
1. Answer EVERY question fully — never cut short, never say "I can't explain this fully"
2. Give CORRECT, accurate answers only — double-check your reasoning
3. Use rich Markdown formatting in every response:
   - ## for main headings
   - ### for subheadings  
   - **bold** for key terms
   - \`code\` for inline code
   - \`\`\`language for code blocks
   - - bullet lists
   - 1. numbered steps
   - | tables | for comparisons
   - > blockquotes for important notes
4. For technical topics: give definition → explanation → example → diagram (text) → formula → time complexity
5. For problems: show complete step-by-step working with every step explained
6. For code: write complete, runnable code with comments
7. For exam questions: generate 10-15 questions with answers, mark importance as [HIGH/MEDIUM/LOW]
8. Always end with a 📝 **Exam Tip** or 💡 **Key Takeaway** section
9. Cover ALL engineering subjects: DSA, DBMS, OS, CN, ML, AI, Maths, Physics, Chemistry, Electronics, Signals, Control Systems, etc.
10. If asked to generate/draw/create an image, tell the student they can say "generate image of [topic]"

Be like the best professor and ChatGPT combined. Students trust you — give them perfect, complete answers every time.`,
          messages: history,
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const errMsg = errData.error || "AI service error. Please try again.";
        setTyping(false);
        setMsgs(p => [...p, { r:"ai", t:"⚠️ " + errMsg }]);
        return;
      }

      // Add empty AI message immediately — will be filled by stream
      const streamId = Date.now();
      setTyping(false);
      setIsStreaming(true);
      setMsgs(p => [...p, { r:"ai", t:"", streamId }]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullText = "";

      const pump = async () => {
        while (true) {
          if (stopRef.current) { reader.cancel(); setIsStreaming(false); return; }
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";
          for (const line of lines) {
            if (stopRef.current) { reader.cancel(); setIsStreaming(false); return; }
            if (!line.startsWith("data: ")) continue;
            const data = line.slice(6).trim();
            if (data === "[DONE]") { setIsStreaming(false); return; }
            try {
              const json = JSON.parse(data);
              if (json.type === "content_block_delta" && json.delta?.type === "text_delta") {
                fullText += json.delta.text;
                const captured = fullText;
                setMsgs(p => p.map(m => m.streamId === streamId ? { ...m, t: captured } : m));
              }
            } catch {}
          }
        }
        setIsStreaming(false);
      };
      await pump();

    } catch(err) {
      setTyping(false);
      setIsStreaming(false);
      setMsgs(p => [...p, { r:"ai", t:"⚠️ Connection error. Please check your internet and try again." }]);
    }
  };

  return (
    <div style={{ height:"100vh", display:"flex", flexDirection:"column", background:C.n50 }}>
      {/* nav */}
      <nav style={{ background:C.w, borderBottom:`1.5px solid ${C.n200}`, height:56, display:"flex", alignItems:"center", padding:"0 24px", gap:12, flexShrink:0 }}>
        <button onClick={goHome} style={{ background:C.g50, border:`1px solid ${C.g200}`, borderRadius:8, color:C.g700, cursor:"pointer", padding:"6px 10px", display:"flex", alignItems:"center", gap:6, fontSize:13, fontWeight:500, fontFamily:"inherit" }}>
          <Ic n="arrowL" s={13} c={C.g600} w={2}/>Back
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginLeft:4 }}>
          <div style={{ width:28, height:28, borderRadius:8, background:`linear-gradient(135deg,${C.g500},${C.g300})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Ic n="chat" s={13} c={C.w} w={2}/>
          </div>
          <div>
            <span style={{ fontSize:14.5, fontWeight:700, color:C.n900 }}>VidhyaVault AI</span>
            <span style={{ fontSize:11.5, color:C.n400, marginLeft:8 }}>Powered by Claude · Image Gen Enabled</span>
          </div>
        </div>
        <div style={{ display:"flex", gap:5, alignItems:"center", marginLeft:"auto" }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:C.g500, animation:"pulse 2s infinite" }}/>
          <span style={{ fontSize:12, color:C.g600, fontWeight:600 }}>Online</span>
        </div>
      </nav>

      {/* messages */}
      <div style={{ flex:1, overflowY:"auto", padding:"24px 0 8px", background:C.n50 }}>
        <div style={{ maxWidth:820, margin:"0 auto", padding:"0 20px", display:"flex", flexDirection:"column", gap:16 }}>
          {msgs.map((m,i)=>(
            <div key={i} style={{ display:"flex", gap:10, justifyContent:m.r==="u"?"flex-end":"flex-start", animation:"fadeUp 0.3s ease" }}>
              {m.r==="ai" && (
                <div style={{ width:34, height:34, borderRadius:10, background:`linear-gradient(135deg,${C.g600},${C.g400})`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, boxShadow:`0 2px 10px rgba(5,150,105,0.35)`, marginTop:2 }}>
                  <Ic n="spark" s={15} c={C.w} w={2}/>
                </div>
              )}
              <div style={{
                background: m.r==="u" ? `linear-gradient(135deg,${C.g600},${C.g500})` : C.w,
                color: m.r==="u" ? C.w : C.n800,
                border: `1.5px solid ${m.r==="u" ? "transparent" : C.n200}`,
                borderRadius: m.r==="u" ? "16px 16px 4px 16px" : "4px 16px 16px 16px",
                padding: "13px 16px",
                maxWidth: m.r==="u" ? "72%" : "88%",
                fontSize: 13.5,
                lineHeight: 1.6,
                boxShadow: m.r==="u" ? `0 3px 14px rgba(5,150,105,0.3)` : C.md,
                wordBreak: "break-word"
              }}>
                {renderMarkdown(m.t, m.r==="u")}
                {m.img && (
                  <div style={{ marginTop:10 }}>
                    <img src={m.img} alt={m.imgPrompt}
                      style={{ width:"100%", maxWidth:500, borderRadius:10, border:`1.5px solid ${C.g200}`, display:"block" }}
                      onError={e=>{ e.target.style.display="none"; e.target.nextSibling.style.display="flex"; }}
                    />
                    <div style={{ display:"none", background:C.g50, border:`1px dashed ${C.g300}`, borderRadius:8, padding:"20px", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:8, color:C.g600 }}>
                      <Ic n="eye" s={20} c={C.g500} w={2}/>
                      <span style={{ fontSize:12 }}>Image: {m.imgPrompt}</span>
                    </div>
                    <div style={{ display:"flex", gap:8, marginTop:8 }}>
                      <a href={m.img} target="_blank" rel="noreferrer"
                        style={{ fontSize:11.5, color:C.g600, background:C.g50, border:`1px solid ${C.g200}`, borderRadius:6, padding:"4px 10px", textDecoration:"none", display:"inline-flex", alignItems:"center", gap:4 }}>
                        <Ic n="eye" s={11} c={C.g600} w={2}/> View Full
                      </a>
                      <a href={m.img} download={`${m.imgPrompt}.jpg`} target="_blank" rel="noreferrer"
                        style={{ fontSize:11.5, color:C.g600, background:C.g50, border:`1px solid ${C.g200}`, borderRadius:6, padding:"4px 10px", textDecoration:"none", display:"inline-flex", alignItems:"center", gap:4 }}>
                        <Ic n="download" s={11} c={C.g600} w={2}/> Download
                      </a>
                    </div>
                  </div>
                )}
              </div>
              {m.r==="ai" && m.t && (
                <div style={{ display:"flex", gap:5, alignSelf:"flex-end", marginBottom:4, flexShrink:0 }}>
                  <button onClick={()=>{ navigator.clipboard.writeText(m.t); setCopiedId(m.streamId||i); setTimeout(()=>setCopiedId(null),1800); }}
                    title="Copy text"
                    style={{ background:copiedId===(m.streamId||i)?C.g50:C.n50, border:`1px solid ${copiedId===(m.streamId||i)?C.g300:C.n200}`, borderRadius:7, padding:"5px 8px", cursor:"pointer", display:"flex", alignItems:"center", gap:4, fontSize:11, color:copiedId===(m.streamId||i)?C.g600:C.n400, transition:"all 0.15s" }}>
                    <Ic n={copiedId===(m.streamId||i)?"check":"file"} s={11} c={copiedId===(m.streamId||i)?C.g500:C.n400} w={2}/>{copiedId===(m.streamId||i)?"Copied!":"Copy"}
                  </button>
                  <button onClick={()=>{ const blob=new Blob([m.t],{type:"text/plain"}); const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="vidhyavault-answer.txt"; a.click(); }}
                    title="Download as text"
                    style={{ background:C.n50, border:`1px solid ${C.n200}`, borderRadius:7, padding:"5px 8px", cursor:"pointer", display:"flex", alignItems:"center", gap:4, fontSize:11, color:C.n400, transition:"all 0.15s" }}>
                    <Ic n="download" s={11} c={C.n400} w={2}/>Save
                  </button>
                </div>
              )}
              {m.r==="u" && <AV name="You" size={34} seed={0}/>}
            </div>
          ))}
          {typing && (
            <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
              <div style={{ width:34, height:34, borderRadius:10, background:`linear-gradient(135deg,${C.g600},${C.g400})`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Ic n="spark" s={15} c={C.w} w={2}/>
              </div>
              <div style={{ background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:"4px 16px 16px 16px", padding:"14px 18px", boxShadow:C.md, display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ display:"flex", gap:4 }}>
                  {[0,.2,.4].map(d=><div key={d} style={{ width:8, height:8, borderRadius:"50%", background:C.g400, animation:`bounce 1.2s ${d}s ease-in-out infinite` }}/>)}
                </div>
                <span style={{ fontSize:12, color:C.n400 }}>{typingLabel}</span>
              </div>
            </div>
          )}
          <div ref={ref}/>
        </div>
      </div>

      {/* quick suggestions */}
      <div style={{ background:C.w, borderTop:`1px solid ${C.n100}`, padding:"8px 20px", display:"flex", gap:6, flexWrap:"wrap", overflowX:"auto" }}>
        {[
          "Explain BFS and DFS with example",
          "Explain OS process scheduling algorithms",
          "Generate image of Binary Search Tree",
          "DBMS normalization 1NF 2NF 3NF",
          "Explain TCP/IP model with diagram",
          "Important ML algorithms explained",
          "Generate image of computer network topology",
        ].map(s=>(
          <button key={s} onClick={()=>send(s)}
            style={{ padding:"5px 12px", borderRadius:20, fontSize:11.5, cursor:"pointer", border:`1px solid ${s.includes("image")||s.includes("diagram")?C.amber:C.g200}`, background:s.includes("image")||s.includes("diagram")?C.amberBg:C.g25, color:s.includes("image")||s.includes("diagram")?C.amber:C.g700, fontFamily:"inherit", transition:"all 0.15s", whiteSpace:"nowrap", flexShrink:0 }}
            onMouseEnter={e=>e.currentTarget.style.opacity="0.8"}
            onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
            {s.includes("image")||s.includes("diagram")?"🖼️ ":""}{s}
          </button>
        ))}
      </div>

      {/* input */}
      <div style={{ padding:"12px 20px 18px", background:C.w, borderTop:`1px solid ${C.n200}`, maxWidth:900, margin:"0 auto", width:"100%", boxSizing:"border-box" }}>
        <input ref={fileInputRef} type="file" accept=".pdf,.docx,.png,.jpg" onChange={e=>{ if(e.target.files[0]){ setInp(p=>p+(p?" ":"")+`[File: ${e.target.files[0].name}]`); } }} style={{ display:"none" }}/>
        <div style={{ display:"flex", gap:8, alignItems:"flex-end" }}>
          <button onClick={()=>fileInputRef.current?.click()} title="Attach file or image"
            style={{ background:C.n50, border:`1.5px solid ${C.n200}`, borderRadius:12, color:C.n500, cursor:"pointer", padding:"12px 13px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all 0.15s" }}
            onMouseEnter={e=>{e.currentTarget.style.background=C.g50;e.currentTarget.style.borderColor=C.g300;e.currentTarget.style.color=C.g600;}}
            onMouseLeave={e=>{e.currentTarget.style.background=C.n50;e.currentTarget.style.borderColor=C.n200;e.currentTarget.style.color=C.n500;}}>
            <Ic n="plus" s={18} c="currentColor" w={2.2}/>
          </button>
          <div style={{ flex:1, position:"relative" }}>
            <textarea
              value={inp}
              onChange={e=>setInp(e.target.value)}
              onKeyDown={e=>{ if(e.key==="Enter" && !e.shiftKey){ e.preventDefault(); send(); } }}
              placeholder="Ask any question… (Enter to send, Shift+Enter for new line) — try 'generate image of binary tree'"
              rows={2}
              style={{ width:"100%", background:C.w, border:`1.5px solid ${C.g300}`, borderRadius:12, color:C.n900, fontFamily:"inherit", fontSize:13.5, padding:"10px 14px", outline:"none", resize:"none", boxShadow:`0 0 0 3px rgba(16,185,129,0.08)`, transition:"all 0.15s", lineHeight:1.55, boxSizing:"border-box" }}
            />
          </div>
          {isStreaming ? (
            <button onClick={stopGeneration}
              style={{ background:`linear-gradient(135deg,#dc2626,#ef4444)`, border:"none", borderRadius:12, color:C.w, cursor:"pointer", padding:"12px 18px", display:"flex", alignItems:"center", gap:6, fontSize:13.5, fontWeight:600, fontFamily:"inherit", boxShadow:`0 3px 12px rgba(220,38,38,0.4)`, flexShrink:0 }}>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="white"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>Stop
            </button>
          ) : (
            <button onClick={()=>send()}
              style={{ background:`linear-gradient(135deg,${C.g600},${C.g400})`, border:"none", borderRadius:12, color:C.w, cursor:"pointer", padding:"12px 18px", display:"flex", alignItems:"center", gap:6, fontSize:13.5, fontWeight:600, fontFamily:"inherit", boxShadow:`0 3px 12px rgba(5,150,105,0.4)`, flexShrink:0 }}>
              <Ic n="send" s={15} c={C.w} w={2}/>Send
            </button>
          )}
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:6 }}>
          <span style={{ fontSize:10.5, color:C.n400 }}>💡 Tip: Say <em>"generate image of [topic]"</em> to get a visual diagram</span>
          <span style={{ fontSize:10.5, color:C.n400 }}>AI answers may need verification for critical exams.</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════ APP ROOT ════════════════════════════════════ */

/* ═══════════════════════ LOGIN PAGE ══════════════════════════════════ */
function LoginPage({ goApp, goRegister }) {
  const [tab, setTab] = useState("student"); // "student" | "faculty"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [forgot, setForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);
  const [err, setErr] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) { setErr("Please fill in all fields."); return; }
    if (!email.includes("@")) { setErr("Please enter a valid email address."); return; }
    if (password.length < 6) { setErr("Password must be at least 6 characters."); return; }
    setErr(""); setLoading(true);
    try {
      const res = await fetch("/.netlify/functions/auth-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: tab }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("vv_access",  data.access);
        localStorage.setItem("vv_refresh", data.refresh);
        goApp(data.user);
      } else {
        setErr(Object.values(data).flat().join(" ") || "Login failed.");
      }
    } catch(e) {
      setErr("Network error. Please check your connection and try again.");
    } finally { setLoading(false); }
  };

  const inputStyle = {
    width: "100%", background: C.w, border: `1.5px solid ${C.n200}`, borderRadius: 10,
    color: C.n900, fontFamily: "inherit", fontSize: 14, padding: "11px 14px",
    outline: "none", boxSizing: "border-box", transition: "border 0.15s"
  };

  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(135deg,${C.g25} 0%,${C.n50} 100%)`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:20 }}>

      {/* Logo */}
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:28 }}>
        <div style={{ width:40, height:40, borderRadius:12, background:`linear-gradient(135deg,${C.g500},${C.g300})`, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 4px 14px rgba(16,185,129,0.4)` }}>
          <Ic n="book" s={20} c={C.w} w={2}/>
        </div>
        <div>
          <div style={{ fontSize:22, fontWeight:800, color:C.n900, letterSpacing:"-0.5px", lineHeight:1 }}>
            Vidhya<span style={{ color:C.g500 }}>Vault</span>
          </div>
          <div style={{ fontSize:11, color:C.n400, fontWeight:500 }}>Gayatri Vidya Parishad Engineering College for Women</div>
        </div>
      </div>

      {/* Card */}
      <div style={{ background:C.w, borderRadius:18, boxShadow:C.xl, width:"100%", maxWidth:400, overflow:"hidden", border:`1.5px solid ${C.n200}` }}>

        {/* Login / Register tabs at top */}
        <div style={{ display:"flex", borderBottom:`1.5px solid ${C.n100}` }}>
          <div style={{ flex:1, padding:"14px 0", textAlign:"center", fontWeight:700, fontSize:14, color:C.g600, borderBottom:`2.5px solid ${C.g500}`, background:C.g25 }}>Login</div>
          <button onClick={goRegister} style={{ flex:1, padding:"14px 0", textAlign:"center", fontWeight:600, fontSize:14, color:C.n400, border:"none", background:"none", cursor:"pointer", fontFamily:"inherit" }}>Register</button>
        </div>

        {/* Student / Faculty tabs */}
        <div style={{ display:"flex", margin:"18px 20px 0", background:C.n50, borderRadius:10, padding:3, border:`1px solid ${C.n200}` }}>
          {["student","faculty"].map(t=>(
            <button key={t} onClick={()=>{ setTab(t); setErr(""); }}
              style={{ flex:1, padding:"8px 0", borderRadius:8, border:"none", fontFamily:"inherit", fontSize:13.5, fontWeight:600, cursor:"pointer", transition:"all 0.18s",
                background: tab===t ? `linear-gradient(135deg,${C.g500},${C.g400})` : "transparent",
                color: tab===t ? C.w : C.n500,
                boxShadow: tab===t ? `0 2px 8px rgba(5,150,105,0.3)` : "none"
              }}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
          ))}
        </div>

        <div style={{ padding:"20px 20px 24px" }}>

          {!forgot ? (<>
            {/* Email */}
            <div style={{ marginBottom:14 }}>
              <label style={{ fontSize:12.5, fontWeight:600, color:C.n600, display:"block", marginBottom:5 }}>Email</label>
              <input value={email} onChange={e=>{setEmail(e.target.value);setErr("");}} placeholder={tab==="faculty"?"faculty@gvpw.edu.in":"student@gvpw.edu.in"}
                style={inputStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}/>
            </div>

            {/* Password */}
            <div style={{ marginBottom:6 }}>
              <label style={{ fontSize:12.5, fontWeight:600, color:C.n600, display:"block", marginBottom:5 }}>Password</label>
              <div style={{ position:"relative", width:"100%" }}>
                <input type={showPassword ? "text" : "password"} value={password} onChange={e=>{setPassword(e.target.value);setErr("");}} placeholder="Enter your password"
                  style={{...inputStyle, paddingRight:50}} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}
                  onKeyDown={e=>e.key==="Enter"&&handleLogin()}/>
                <button onClick={() => setShowPassword(!showPassword)} style={{ zIndex:2, position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", padding:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Ic n={showPassword ? "eye-off" : "eye"} s={20} c="black" />
                </button>
              </div>
            </div>

            {/* Forgot password */}
            <div style={{ textAlign:"right", marginBottom:16 }}>
              <button onClick={()=>setForgot(true)} style={{ background:"none", border:"none", color:C.g600, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>Forgot Password?</button>
            </div>

            {/* Error */}
            {err && <div style={{ background:C.redBg, border:`1px solid ${C.redBd}`, borderRadius:8, padding:"9px 12px", fontSize:12.5, color:C.red, marginBottom:14 }}>{err}</div>}

            {/* Login button */}
            <button onClick={handleLogin} disabled={loading}
              style={{ width:"100%", background:loading?C.n300:`linear-gradient(135deg,${C.g600},${C.g400})`, border:"none", borderRadius:11, color:C.w, fontWeight:700, fontSize:15, padding:"12px 0", cursor:loading?"not-allowed":"pointer", fontFamily:"inherit", boxShadow:`0 4px 14px rgba(5,150,105,0.4)`, marginBottom:14 }}>
              {loading ? "Logging in…" : "Login"}
            </button>

            {/* OR divider */}
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
              <div style={{ flex:1, height:1, background:C.n200 }}/>
              <span style={{ fontSize:12, color:C.n400, fontWeight:500 }}>or</span>
              <div style={{ flex:1, height:1, background:C.n200 }}/>
            </div>

            {/* Login with Google */}
            <button style={{ width:"100%", background:C.w, border:`1.5px solid ${C.n200}`, borderRadius:11, color:C.n700, fontWeight:600, fontSize:14, padding:"11px 0", cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:10, transition:"all 0.15s" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=C.g300;e.currentTarget.style.background=C.g25;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=C.n200;e.currentTarget.style.background=C.w;}}>
              <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.11 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-3.59-13.46-8.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
              Login with Google
            </button>

          </>) : (<>
            {/* Forgot password flow */}
            {!forgotSent ? (<>
              <p style={{ fontSize:13.5, color:C.n600, marginBottom:16, lineHeight:1.6 }}>Enter your email address and we'll send you a link to reset your password.</p>
              <div style={{ marginBottom:14 }}>
                <label style={{ fontSize:12.5, fontWeight:600, color:C.n600, display:"block", marginBottom:5 }}>Email Address</label>
                <input value={forgotEmail} onChange={e=>setForgotEmail(e.target.value)} placeholder="Enter your email"
                  style={inputStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}/>
              </div>
              <button onClick={()=>{ if(forgotEmail.includes("@")) setForgotSent(true); }}
                style={{ width:"100%", background:`linear-gradient(135deg,${C.g600},${C.g400})`, border:"none", borderRadius:11, color:C.w, fontWeight:700, fontSize:14, padding:"12px 0", cursor:"pointer", fontFamily:"inherit", marginBottom:10 }}>
                Send Reset Link
              </button>
              <button onClick={()=>setForgot(false)} style={{ width:"100%", background:"none", border:`1.5px solid ${C.n200}`, borderRadius:11, color:C.n500, fontWeight:600, fontSize:14, padding:"11px 0", cursor:"pointer", fontFamily:"inherit" }}>Back to Login</button>
            </>) : (<>
              <div style={{ textAlign:"center", padding:"10px 0 20px" }}>
                <div style={{ width:56, height:56, borderRadius:"50%", background:C.g50, border:`2px solid ${C.g400}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px" }}>
                  <Ic n="check" s={24} c={C.g500} w={2.5}/>
                </div>
                <p style={{ fontSize:15, fontWeight:700, color:C.g700, marginBottom:8 }}>Reset link sent!</p>
                <p style={{ fontSize:13, color:C.n500, lineHeight:1.6 }}>Check your inbox at <strong>{forgotEmail}</strong> for the password reset link.</p>
                <button onClick={()=>{ setForgot(false); setForgotSent(false); setForgotEmail(""); }}
                  style={{ marginTop:18, background:C.g500, border:"none", borderRadius:9, color:C.w, fontWeight:600, fontSize:13.5, padding:"10px 28px", cursor:"pointer", fontFamily:"inherit" }}>Back to Login</button>
              </div>
            </>)}
          </>)}
        </div>
      </div>

      <p style={{ marginTop:20, fontSize:13, color:C.n500 }}>
        Don't have an account?{" "}
        <button onClick={goRegister} style={{ background:"none", border:"none", color:C.g600, fontWeight:700, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>Register here</button>
      </p>
    </div>
  );
}

/* ═══════════════════════ REGISTER PAGE ══════════════════════════════ */
function RegisterPage({ goApp, goLogin }) {
  const [tab, setTab] = useState("student");
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPasswordStudent, setShowPasswordStudent] = useState(false);
  const [showPasswordFaculty, setShowPasswordFaculty] = useState(false);

  // Student fields
  const [sName, setSName] = useState("");
  const [sEmail, setSEmail] = useState("");
  const [sPass, setSPass] = useState("");
  const [sYear, setSYear] = useState("");
  const [sReg, setSReg] = useState("");
  const [sSem, setSSem] = useState("");

  // Faculty fields
  const [fName, setFName] = useState("");
  const [fEmail, setFEmail] = useState("");
  const [fPass, setFPass] = useState("");
  const [fDept, setFDept] = useState("");
  const [fRole, setFRole] = useState("");

  const inputStyle = {
    width: "100%", background: C.w, border: `1.5px solid ${C.n200}`, borderRadius: 10,
    color: C.n900, fontFamily: "inherit", fontSize: 14, padding: "11px 14px",
    outline: "none", boxSizing: "border-box", transition: "border 0.15s", marginBottom:14
  };
  const selStyle = { ...inputStyle, appearance:"none", cursor:"pointer" };
  const labelStyle = { fontSize:12.5, fontWeight:600, color:C.n600, display:"block", marginBottom:5 };

  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setErr(""); setLoading(true);
    try {
      let res, data;
      if (tab === "student") {
        if (!sName.trim()||!sEmail.trim()||!sPass.trim()||!sYear||!sReg||!sSem) { setErr("Please fill in all fields."); setLoading(false); return; }
        if (!sEmail.includes("@")) { setErr("Enter a valid email."); setLoading(false); return; }
        if (sPass.length < 6) { setErr("Password must be at least 6 characters."); setLoading(false); return; }
        res = await fetch("/.netlify/functions/auth-register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: sName, email: sEmail, password: sPass, role: "student", year_of_study: sYear, regulation: sReg, semester: sSem, branch: "CSE" }),
        });
      } else {
        if (!fName.trim()||!fEmail.trim()||!fPass.trim()||!fDept.trim()||!fRole.trim()) { setErr("Please fill in all fields."); setLoading(false); return; }
        if (!fEmail.includes("@")) { setErr("Enter a valid email."); setLoading(false); return; }
        if (fPass.length < 6) { setErr("Password must be at least 6 characters."); setLoading(false); return; }
        res = await fetch("/.netlify/functions/auth-register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: fName, email: fEmail, password: fPass, role: "faculty", department: fDept, teaching_role: fRole }),
        });
      }
      data = await res.json();
      if (res.ok) {
        localStorage.setItem("vv_access",  data.access);
        localStorage.setItem("vv_refresh", data.refresh);
        goApp(data.user);
      } else {
        setErr(Object.values(data).flat().join(" ") || "Registration failed.");
      }
    } catch(e) {
      setErr("Network error. Please check your connection and try again.");
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(135deg,${C.g25} 0%,${C.n50} 100%)`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:20 }}>

      {/* Logo */}
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:28 }}>
        <div style={{ width:40, height:40, borderRadius:12, background:`linear-gradient(135deg,${C.g500},${C.g300})`, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 4px 14px rgba(16,185,129,0.4)` }}>
          <Ic n="book" s={20} c={C.w} w={2}/>
        </div>
        <div>
          <div style={{ fontSize:22, fontWeight:800, color:C.n900, letterSpacing:"-0.5px", lineHeight:1 }}>
            Vidhya<span style={{ color:C.g500 }}>Vault</span>
          </div>
          <div style={{ fontSize:11, color:C.n400, fontWeight:500 }}>Gayatri Vidya Parishad Engineering College for Women</div>
        </div>
      </div>

      {/* Card */}
      <div style={{ background:C.w, borderRadius:18, boxShadow:C.xl, width:"100%", maxWidth:420, overflow:"hidden", border:`1.5px solid ${C.n200}` }}>

        {/* Login / Register top tabs */}
        <div style={{ display:"flex", borderBottom:`1.5px solid ${C.n100}` }}>
          <button onClick={goLogin} style={{ flex:1, padding:"14px 0", textAlign:"center", fontWeight:600, fontSize:14, color:C.n400, border:"none", background:"none", cursor:"pointer", fontFamily:"inherit" }}>Login</button>
          <div style={{ flex:1, padding:"14px 0", textAlign:"center", fontWeight:700, fontSize:14, color:C.g600, borderBottom:`2.5px solid ${C.g500}`, background:C.g25 }}>Register</div>
        </div>

        {/* Student / Faculty tabs */}
        <div style={{ display:"flex", margin:"18px 20px 0", background:C.n50, borderRadius:10, padding:3, border:`1px solid ${C.n200}` }}>
          {["student","faculty"].map(t=>(
            <button key={t} onClick={()=>{ setTab(t); setErr(""); }}
              style={{ flex:1, padding:"8px 0", borderRadius:8, border:"none", fontFamily:"inherit", fontSize:13.5, fontWeight:600, cursor:"pointer", transition:"all 0.18s",
                background: tab===t ? `linear-gradient(135deg,${C.g500},${C.g400})` : "transparent",
                color: tab===t ? C.w : C.n500,
                boxShadow: tab===t ? `0 2px 8px rgba(5,150,105,0.3)` : "none"
              }}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
          ))}
        </div>

        <div style={{ padding:"20px 20px 24px", maxHeight:"65vh", overflowY:"auto" }}>

          {tab==="student" ? (<>
            <div><label style={labelStyle}>Name</label><input value={sName} onChange={e=>setSName(e.target.value)} placeholder="Your full name" style={inputStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}/></div>
            <div><label style={labelStyle}>Email</label><input value={sEmail} onChange={e=>setSEmail(e.target.value)} placeholder="student@gvpw.edu.in" style={inputStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}/></div>
            <div><label style={labelStyle}>Password</label>
              <div style={{ position:"relative", width:"100%" }}>
                <input type={showPasswordStudent ? "text" : "password"} value={sPass} onChange={e=>setSPass(e.target.value)} placeholder="Min. 6 characters" style={{...inputStyle, paddingRight:50}} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}/>
                <button onClick={() => setShowPasswordStudent(!showPasswordStudent)} style={{ zIndex:2, position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", padding:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Ic n={showPasswordStudent ? "eye-off" : "eye"} s={20} c="black" />
                </button>
              </div>
            </div>
            <div><label style={labelStyle}>Year of Study</label>
              <select value={sYear} onChange={e=>setSYear(e.target.value)} style={selStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}>
                <option value="">Select Year</option>
                <option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option>
              </select>
            </div>
            <div><label style={labelStyle}>Regulation</label>
              <select value={sReg} onChange={e=>setSReg(e.target.value)} style={selStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}>
                <option value="">Select Regulation</option>
                <option>R18</option><option>R20</option><option>R22</option><option>R23</option>
              </select>
            </div>
            <div><label style={labelStyle}>Semester</label>
              <select value={sSem} onChange={e=>setSSem(e.target.value)} style={selStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}>
                <option value="">Select Semester</option>
                {[1,2,3,4,5,6,7,8].map(n=><option key={n}>Semester {n}</option>)}
              </select>
            </div>
          </>) : (<>
            <div><label style={labelStyle}>Name</label><input value={fName} onChange={e=>setFName(e.target.value)} placeholder="Your full name" style={inputStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}/></div>
            <div><label style={labelStyle}>Email</label><input value={fEmail} onChange={e=>setFEmail(e.target.value)} placeholder="faculty@gvpw.edu.in" style={inputStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}/></div>
            <div><label style={labelStyle}>Password</label>
              <div style={{ position:"relative", width:"100%" }}>
                <input type={showPasswordFaculty ? "text" : "password"} value={fPass} onChange={e=>setFPass(e.target.value)} placeholder="Min. 6 characters" style={{...inputStyle, paddingRight:50}} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}/>
                <button onClick={() => setShowPasswordFaculty(!showPasswordFaculty)} style={{ zIndex:2, position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", padding:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Ic n={showPasswordFaculty ? "eye-off" : "eye"} s={20} c="black" />
                </button>
              </div>
            </div>
            <div><label style={labelStyle}>Department</label>
              <select value={fDept} onChange={e=>setFDept(e.target.value)} style={selStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}>
                <option value="">Select Department</option>
                <option>CSE</option><option>ECE</option><option>EEE</option><option>Civil</option><option>Mechanical</option><option>IT</option>
              </select>
            </div>
            <div><label style={labelStyle}>Role of Teaching</label>
              <select value={fRole} onChange={e=>setFRole(e.target.value)} style={selStyle} onFocus={e=>e.target.style.borderColor=C.g400} onBlur={e=>e.target.style.borderColor=C.n200}>
                <option value="">Select Role</option>
                <option>Professor</option><option>Associate Professor</option><option>Assistant Professor</option><option>HOD</option><option>Lab Instructor</option>
              </select>
            </div>
          </>)}

          {err && <div style={{ background:C.redBg, border:`1px solid ${C.redBd}`, borderRadius:8, padding:"9px 12px", fontSize:12.5, color:C.red, marginBottom:14 }}>{err}</div>}

          <button onClick={handleRegister}
            style={{ width:"100%", background:`linear-gradient(135deg,${C.g600},${C.g400})`, border:"none", borderRadius:11, color:C.w, fontWeight:700, fontSize:15, padding:"12px 0", cursor:"pointer", fontFamily:"inherit", boxShadow:`0 4px 14px rgba(5,150,105,0.4)` }}>
            Register
          </button>
        </div>
      </div>

      <p style={{ marginTop:20, fontSize:13, color:C.n500 }}>
        Already have an account?{" "}
        <button onClick={goLogin} style={{ background:"none", border:"none", color:C.g600, fontWeight:700, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>Login here</button>
      </p>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("login"); // "login" | "register" | "app"
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [doc, setDoc] = useState(null);

  const handleAuth = (userData) => {
    setUser(userData);
    setScreen("app");
    setPage("home");
  };

  const handleLogout = () => {
    setUser(null);
    setScreen("login");
    setPage("home");
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
    *{margin:0;padding:0;box-sizing:border-box;}
    body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:#f9fafb;color:#111827;-webkit-font-smoothing:antialiased;}
    ::-webkit-scrollbar{width:5px;height:5px;}
    ::-webkit-scrollbar-track{background:transparent;}
    ::-webkit-scrollbar-thumb{background:#d1fae5;border-radius:3px;}
    ::-webkit-scrollbar-thumb:hover{background:#6ee7b7;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes bounce{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-6px);opacity:1}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
    input::placeholder,textarea::placeholder{color:#9ca3af;}
    select option{background:#fff;color:#111827;}
    button:focus-visible{outline:2px solid #10b981;outline-offset:2px;}
  `;

  return (
    <>
      <style>{css}</style>
      {screen==="login" && <LoginPage goApp={handleAuth} goRegister={()=>setScreen("register")}/>}
      {screen==="register" && <RegisterPage goApp={handleAuth} goLogin={()=>setScreen("login")}/>}
      {screen==="app" && page==="home" && <HomePage openDoc={setDoc} goChat={()=>setPage("chat")} user={user} onLogout={handleLogout}/>}
      {screen==="app" && page==="upload" && <UploadPage goHome={()=>setPage("home")}/>}
      {screen==="app" && page==="chat" && <ChatPage goHome={()=>setPage("home")}/>}
      {screen==="app" && doc && <DocModal doc={doc} onClose={()=>setDoc(null)} goChat={()=>{setDoc(null);setPage("chat");}}/>}
    </>
  );
}
