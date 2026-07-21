"use client";

import { useState, useEffect, useRef } from "react";

/* ── helpers ── */

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.1 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(22px)", transition: `all .75s cubic-bezier(.2,.7,.3,1) ${delay}s` }}>{children}</div>;
}

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / 1300, 1);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* ── data ── */

const PHONE = "(512) 837-1779";
const TEL = "512-837-1779";
const EMAIL = "a1autoandrepair@gmail.com";
const ADDR = "822 Wagon Trail, Austin, TX 78758";
const MAPS = "https://www.google.com/maps/search/?api=1&query=822+Wagon+Trail+Austin+TX+78758";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// A-1 open Mon-Sat 9-5, closed Sunday
const A1_HOURS = [null, [9, 17], [9, 17], [9, 17], [9, 17], [9, 17], [9, 17]];

// Verified from public listings — every one of these is closed Saturday
const OTHERS = [
  { name: "Brownie's Automotive", weekday: "8am - 6pm", sat: false },
  { name: "Tech One Automotive", weekday: "7am - 6pm", sat: false },
  { name: "Auto Tek", weekday: "7am - 5pm", sat: false },
  { name: "Juke Auto", weekday: "8am - 5:30pm", sat: false },
  { name: "Newman's Automotive", weekday: "7am - 6pm", sat: false },
  { name: "Lone Star Complete Auto", weekday: "9am - 5pm", sat: false },
];

const SERVICES = [
  { t: "Engine Repair & Diagnostics", d: "Check engine lights, misfires, overheating, timing. We tell you what it is before we touch it.", items: ["Computer diagnostics", "Engine rebuilds", "Timing belts & chains", "Cooling system & water pumps"] },
  { t: "Brakes & Suspension", d: "Pads, rotors, shocks, struts, alignment issues. The stuff that keeps you on the road.", items: ["Brake pads & rotors", "Shock absorbers & struts", "Steering & power steering", "Wheel bearings"] },
  { t: "Electrical Systems", d: "Starters, alternators, batteries, wiring, and the gremlins nobody else wants to chase down.", items: ["Starters & alternators", "Battery & charging systems", "Wiring & fuse diagnosis", "Electronic control modules"] },
  { t: "Routine Maintenance", d: "Oil, filters, fluids, inspections. In and out, no upsell, no lecture.", items: ["Oil & filter changes", "Fluid flushes", "State inspections", "Scheduled maintenance"] },
  { t: "A/C & Heating", d: "Texas summer is not the time to find out your compressor is gone.", items: ["A/C recharge & leak testing", "Compressor replacement", "Heater cores", "Blower motors"] },
  { t: "Body & Collision", d: "Panel work, bumpers, and the dents that came out of nowhere in a parking lot.", items: ["Body panel repair", "Bumper repair", "Rust & corrosion", "Paint matching"] },
];

const TIMELINE = [
  { y: "1981", t: "Hoang starts turning wrenches", d: "Customers still bring in cars he first worked on when they were teenagers." },
  { y: "1987", t: "Goes into business", d: "Thirty-nine years in the Austin automotive repair trade." },
  { y: "1996", t: "Moves to Wagon Trail", d: "Same address on the North Austin side of town ever since." },
  { y: "1997", t: "A-1 Automotive & Repair", d: "Officially on the books. Family owned, native Austinite, never sold." },
  { y: "2026", t: "Still open Saturdays", d: "Hoang, Ben, and the crew. Same shop, same phone number, same answer." },
];

const REVIEWS = [
  { n: "Long-time customer", s: "Google", t: "This has been my go-to mechanic for at least 15 years. It looks like a mess with cars in various states of repair scattered about the yard, but don't let the appearances fool you. Honest, fast, and reasonable." },
  { n: "Married since 1987", s: "Google", t: "Best auto repair place my wife and I have ever used. Hoang and Ben and all the other mechanics are beyond knowledgeable and a pleasure to deal with. Just super honest and fair." },
  { n: "13-year customer", s: "Google", t: "I highly recommend these guys when anyone is asking for a reliable mechanic. My brother's truck just needed gas, and Hoang put it in and didn't even charge him." },
  { n: "Since 1981", s: "Directory", t: "He took care of my very first car in 1981 and now he's taking care of all the cars in my family." },
  { n: "Recent visit", s: "Google", t: "Great service at A-1. They helped replace my front shock absorbers today. The owner and staff were friendly, the work was done quickly, and the price was very reasonable." },
];

const NAV = ["Hours", "Services", "History", "Reviews", "Visit"];

/* ── component ── */

export default function A1Automotive() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(null);
  const [pickDay, setPickDay] = useState(6); // default Saturday — the point of the section
  const [openSvc, setOpenSvc] = useState(0);
  const [tl, setTl] = useState(4);

  useEffect(() => {
    const tick = () => {
      const d = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }));
      setNow(d);
    };
    tick();
    const i = setInterval(tick, 30000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const h = () => {
      setScrolled(window.scrollY > 40);
      const max = document.body.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const ink = "#16181A";
  const steel = "#23272C";
  const amber = "#E39B1F";
  const amberDim = "#C4831279";
  const paper = "#F5F4F1";
  const line = "#DFDDD7";
  const gray = "#6B7178";
  const head = "'Archivo', system-ui, sans-serif";
  const body = "'Inter', system-ui, sans-serif";

  let isOpen = false, statusText = "Checking hours";
  if (now) {
    const dow = now.getDay();
    const hrs = A1_HOURS[dow];
    const mins = now.getHours() * 60 + now.getMinutes();
    if (hrs && mins >= hrs[0] * 60 && mins < hrs[1] * 60) {
      isOpen = true;
      statusText = `Open now until 5:00 PM`;
    } else if (hrs && mins < hrs[0] * 60) {
      statusText = `Closed \u00b7 opens at 9:00 AM today`;
    } else {
      const next = DAYS[(dow + 1) % 7];
      statusText = dow === 6 ? "Closed \u00b7 opens Monday at 9:00 AM" : `Closed \u00b7 opens ${next} at 9:00 AM`;
    }
  }

  const Rule = ({ label }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "18px" }}>
      <span style={{ width: "28px", height: "3px", background: amber }} />
      <span style={{ fontFamily: head, fontSize: "12px", fontWeight: 700, letterSpacing: "2.6px", textTransform: "uppercase", color: amber }}>{label}</span>
    </div>
  );

  const Mark = ({ light }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <div style={{ width: "38px", height: "38px", background: amber, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "3px" }}>
        <span style={{ fontFamily: head, fontWeight: 900, fontSize: "17px", color: ink, letterSpacing: "-1px" }}>A1</span>
      </div>
      <div style={{ lineHeight: 1.15 }}>
        <p style={{ fontFamily: head, fontSize: "16px", fontWeight: 800, letterSpacing: "-0.3px", color: light ? "#fff" : ink }}>A-1 AUTOMOTIVE</p>
        <p style={{ fontSize: "9.5px", fontWeight: 600, letterSpacing: "2.2px", textTransform: "uppercase", color: light ? "rgba(255,255,255,.45)" : gray }}>& Repair &middot; Austin</p>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: body, background: "#fff", color: ink, minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth}
        a{text-decoration:none}
        button{font-family:'Inter',sans-serif}
        ::selection{background:rgba(227,155,31,.25)}
        .wrap{max-width:1140px;margin:0 auto;padding:0 40px}
        .g3{display:grid;grid-template-columns:repeat(3,1fr)}
        .g2{display:grid;grid-template-columns:1fr 1fr}
        .g21{display:grid;grid-template-columns:1.15fr 1fr}
        .dnav{display:flex;gap:26px;align-items:center}
        .mtog{display:none}
        .scall{display:none}
        .hatch{background-image:repeating-linear-gradient(45deg,rgba(227,155,31,.09) 0 10px,transparent 10px 20px)}
        @keyframes blip{0%,100%{opacity:1}50%{opacity:.3}}
        @keyframes fu{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .fade{animation:fu .45s cubic-bezier(.2,.7,.3,1)}
        @media(max-width:900px){
          .wrap{padding:0 20px}
          .g3{grid-template-columns:1fr}
          .g2,.g21{grid-template-columns:1fr;gap:32px!important}
          .dnav{display:none}
          .mtog{display:block}
          .scall{display:flex}
          .sec{padding-top:56px!important;padding-bottom:56px!important}
          body{padding-bottom:64px}
          .daybar{overflow-x:auto}
        }
      `}</style>

      <div style={{ position: "fixed", top: 0, left: 0, height: "3px", width: `${progress}%`, background: amber, zIndex: 200, transition: "width .1s linear" }} />

      {/* status strip */}
      <div style={{ background: ink, color: "#fff", padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", flexWrap: "wrap", fontSize: "13px" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600 }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: isOpen ? "#4ADE80" : "#94A3B8", animation: isOpen ? "blip 2s infinite" : "none" }} />
          {statusText}
        </span>
        <span style={{ opacity: .3 }}>|</span>
        <span style={{ color: amber, fontWeight: 700 }}>Open Saturdays</span>
        <span style={{ opacity: .3 }}>|</span>
        <a href={`tel:${TEL}`} style={{ color: "#fff", fontWeight: 700, borderBottom: "1px solid rgba(255,255,255,.4)" }}>{PHONE}</a>
      </div>

      {/* nav */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: scrolled ? "rgba(255,255,255,.97)" : "#fff", backdropFilter: scrolled ? "blur(12px)" : "none", borderBottom: `1px solid ${line}`, boxShadow: scrolled ? "0 2px 18px rgba(0,0,0,.05)" : "none", transition: "all .3s" }}>
        <div className="wrap" style={{ height: "74px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href="#"><Mark /></a>
          <div className="dnav">
            {NAV.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: "14px", fontWeight: 500, color: gray, transition: "color .2s" }}
                onMouseEnter={e => e.target.style.color = ink} onMouseLeave={e => e.target.style.color = gray}>{l}</a>
            ))}
            <a href={`tel:${TEL}`} style={{ background: ink, color: "#fff", padding: "11px 22px", borderRadius: "4px", fontSize: "14px", fontWeight: 600, transition: "all .2s" }}
              onMouseEnter={e => { e.target.style.background = amber; e.target.style.color = ink; }}
              onMouseLeave={e => { e.target.style.background = ink; e.target.style.color = "#fff"; }}>Call the Shop</a>
          </div>
          <button className="mtog" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu"
            style={{ background: ink, color: "#fff", border: "none", padding: "10px 18px", borderRadius: "4px", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
        {menuOpen && (
          <div className="wrap fade" style={{ paddingBottom: "16px", borderTop: `1px solid ${line}`, paddingTop: "8px" }}>
            {NAV.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                style={{ display: "block", padding: "13px 0", fontSize: "16px", fontWeight: 600, color: ink, borderBottom: "1px solid #f2f1ee" }}>{l}</a>
            ))}
          </div>
        )}
      </nav>

      {/* hero */}
      <section style={{ background: ink, position: "relative", overflow: "hidden" }}>
        <div className="hatch" style={{ position: "absolute", inset: 0, opacity: .5 }} />
        <div style={{ position: "absolute", right: "-90px", top: "-90px", width: "420px", height: "420px", border: `1px solid rgba(227,155,31,.14)`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", right: "10px", top: "40px", width: "260px", height: "260px", border: `1px solid rgba(227,155,31,.09)`, borderRadius: "50%" }} />
        <div className="wrap sec" style={{ paddingTop: "96px", paddingBottom: "104px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "720px" }}>
            <Reveal>
              <div style={{ display: "inline-block", border: `1px solid ${amberDim}`, background: "rgba(227,155,31,.1)", padding: "6px 15px", borderRadius: "3px", marginBottom: "26px" }}>
                <span style={{ fontFamily: head, fontSize: "11.5px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: amber }}>Family Owned &middot; North Austin &middot; Since 1987</span>
              </div>
            </Reveal>
            <Reveal delay={.07}>
              <h1 style={{ fontFamily: head, fontSize: "clamp(40px,6vw,76px)", fontWeight: 900, lineHeight: .98, letterSpacing: "-2px", color: "#fff", marginBottom: "24px", textTransform: "uppercase" }}>
                The shop your<br />mechanic&rsquo;s<br /><span style={{ color: amber }}>mechanic uses.</span>
              </h1>
            </Reveal>
            <Reveal delay={.14}>
              <p style={{ fontSize: "18px", lineHeight: 1.7, color: "rgba(255,255,255,.6)", maxWidth: "540px", marginBottom: "34px" }}>
                Hoang has been fixing Austin&rsquo;s cars since 1987 and sitting at this address since 1996. No service advisors, no upsell scripts, no waiting room coffee bar. Just the repair, at a fair price, done right.
              </p>
            </Reveal>
            <Reveal delay={.21}>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a href={`tel:${TEL}`} style={{ fontFamily: head, background: amber, color: ink, padding: "17px 34px", fontSize: "15px", fontWeight: 800, letterSpacing: ".4px", borderRadius: "4px", textTransform: "uppercase", transition: "all .25s" }}
                  onMouseEnter={e => e.target.style.transform = "translateY(-2px)"} onMouseLeave={e => e.target.style.transform = "none"}>
                  Call {PHONE}
                </a>
                <a href="#hours" style={{ fontFamily: head, color: "#fff", padding: "17px 34px", fontSize: "15px", fontWeight: 700, letterSpacing: ".4px", border: "1.5px solid rgba(255,255,255,.22)", borderRadius: "4px", textTransform: "uppercase", transition: "all .25s" }}
                  onMouseEnter={e => e.target.style.borderColor = "rgba(255,255,255,.55)"} onMouseLeave={e => e.target.style.borderColor = "rgba(255,255,255,.22)"}>
                  See Hours
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* stats */}
      <section style={{ background: paper, borderBottom: `1px solid ${line}` }}>
        <div className="wrap">
          <div className="g3">
            {[
              { n: <CountUp to={39} />, l: "Years in the trade", d: "Hoang has been under hoods in this city since 1987." },
              { n: <CountUp to={30} />, l: "Years at this address", d: "822 Wagon Trail since 1996. Same shop, same phone." },
              { n: <><CountUp to={6} />/7</>, l: "Days a week open", d: "Including Saturday, when almost nobody else is." },
            ].map((s, i) => (
              <Reveal key={i} delay={i * .07}>
                <div style={{ padding: "42px 28px 42px 0", borderRight: i < 2 ? `1px solid ${line}` : "none", height: "100%" }}>
                  <p style={{ fontFamily: head, fontSize: "56px", fontWeight: 900, letterSpacing: "-2px", color: ink, lineHeight: 1 }}>{s.n}</p>
                  <p style={{ fontFamily: head, fontSize: "13px", fontWeight: 700, letterSpacing: "1.6px", textTransform: "uppercase", color: amber, margin: "10px 0 8px" }}>{s.l}</p>
                  <p style={{ fontSize: "14px", lineHeight: 1.65, color: gray }}>{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOURS — interactive centerpiece */}
      <section id="hours" className="wrap sec" style={{ paddingTop: "88px", paddingBottom: "88px" }}>
        <Reveal>
          <Rule label="Open When You Need It" />
          <h2 style={{ fontFamily: head, fontSize: "clamp(30px,4.2vw,50px)", fontWeight: 900, letterSpacing: "-1.4px", textTransform: "uppercase", lineHeight: 1.02, marginBottom: "16px", maxWidth: "760px" }}>
            Your car breaks on Saturday.<br />So does everyone else&rsquo;s.
          </h2>
          <p style={{ fontSize: "17px", lineHeight: 1.75, color: gray, maxWidth: "580px", marginBottom: "36px" }}>
            Most Austin shops are Monday to Friday, which means you take a day off work or you wait until Monday. Tap a day and see who is actually open.
          </p>
        </Reveal>

        <Reveal delay={.08}>
          <div className="daybar" style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
            {SHORT.map((d, i) => {
              const on = pickDay === i;
              const closed = !A1_HOURS[i];
              return (
                <button key={d} onClick={() => setPickDay(i)}
                  style={{
                    flex: 1, minWidth: "62px", padding: "14px 8px", borderRadius: "5px", cursor: "pointer",
                    fontFamily: head, fontSize: "13px", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase",
                    background: on ? ink : paper,
                    color: on ? (closed ? "#94A3B8" : amber) : ink,
                    border: `1px solid ${on ? ink : line}`,
                    transition: "all .2s",
                  }}>{d}</button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={.14}>
          <div key={pickDay} className="fade" style={{ border: `1px solid ${line}`, borderRadius: "8px", overflow: "hidden" }}>
            {/* A-1 row */}
            <div style={{ background: A1_HOURS[pickDay] ? ink : steel, padding: "22px 26px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: A1_HOURS[pickDay] ? "#4ADE80" : "#64748B" }} />
                <div>
                  <p style={{ fontFamily: head, fontSize: "17px", fontWeight: 800, color: "#fff", letterSpacing: "-.2px" }}>A-1 Automotive &amp; Repair</p>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,.45)", marginTop: "3px" }}>822 Wagon Trail &middot; North Austin</p>
                </div>
              </div>
              <p style={{ fontFamily: head, fontSize: "18px", fontWeight: 800, color: A1_HOURS[pickDay] ? amber : "#94A3B8" }}>
                {A1_HOURS[pickDay] ? "9:00 AM \u2013 5:00 PM" : "Closed"}
              </p>
            </div>

            {/* competitor rows */}
            {OTHERS.map((o, i) => {
              const open = pickDay === 0 ? false : pickDay === 6 ? o.sat : true;
              return (
                <div key={i} style={{ padding: "17px 26px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", borderTop: `1px solid ${line}`, background: open ? "#fff" : paper, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: open ? "#86EFAC" : "#CBD5E1" }} />
                    <p style={{ fontSize: "15px", fontWeight: 600, color: open ? ink : gray }}>{o.name}</p>
                  </div>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: open ? gray : "#A8AEB5" }}>{open ? o.weekday : "Closed"}</p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={.2}>
          <div style={{ marginTop: "20px", padding: "22px 26px", background: paper, border: `1px solid ${line}`, borderLeft: `4px solid ${amber}`, borderRadius: "5px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
            <p style={{ fontSize: "15px", lineHeight: 1.65, color: ink, maxWidth: "620px" }}>
              {pickDay === 6
                ? "Saturday is the whole point. Drop it off in the morning, most jobs are back to you the same day."
                : pickDay === 0
                  ? "Nobody is open Sunday. Call Monday at 9, or leave a message and we will get back to you first thing."
                  : "Open every weekday too. No appointment needed for most work \u2014 bring it by and we will look at it."}
            </p>
            <a href={`tel:${TEL}`} style={{ fontFamily: head, background: ink, color: "#fff", padding: "13px 26px", fontSize: "13px", fontWeight: 800, letterSpacing: ".6px", textTransform: "uppercase", borderRadius: "4px", whiteSpace: "nowrap" }}>Call the Shop</a>
          </div>
        </Reveal>
      </section>

      {/* services */}
      <section id="services" style={{ background: ink }}>
        <div className="wrap sec" style={{ paddingTop: "88px", paddingBottom: "88px" }}>
          <Reveal>
            <Rule label="What We Fix" />
            <h2 style={{ fontFamily: head, fontSize: "clamp(28px,4vw,46px)", fontWeight: 900, letterSpacing: "-1.3px", textTransform: "uppercase", color: "#fff", marginBottom: "38px" }}>
              Everything except the sales pitch
            </h2>
          </Reveal>
          {SERVICES.map((s, i) => {
            const on = openSvc === i;
            return (
              <Reveal key={i} delay={i * .04}>
                <div style={{ borderBottom: "1px solid rgba(255,255,255,.09)" }}>
                  <button onClick={() => setOpenSvc(on ? -1 : i)}
                    style={{ width: "100%", background: "none", border: "none", padding: "24px 0", cursor: "pointer", display: "flex", alignItems: "center", gap: "22px", textAlign: "left" }}>
                    <span style={{ fontFamily: head, fontSize: "13px", fontWeight: 700, color: amber, minWidth: "28px" }}>{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ fontFamily: head, fontSize: "clamp(17px,2.2vw,23px)", fontWeight: 700, color: on ? amber : "#fff", letterSpacing: "-.3px", transition: "color .25s", flex: 1 }}>{s.t}</span>
                    <span style={{ fontSize: "22px", color: amber, transform: on ? "rotate(45deg)" : "none", transition: "transform .3s" }}>+</span>
                  </button>
                  <div style={{ maxHeight: on ? "280px" : "0", overflow: "hidden", transition: "max-height .45s cubic-bezier(.2,.7,.3,1)" }}>
                    <div style={{ paddingLeft: "50px", paddingBottom: "26px" }}>
                      <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: "rgba(255,255,255,.55)", marginBottom: "18px", maxWidth: "620px" }}>{s.d}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                        {s.items.map((it, j) => (
                          <span key={j} style={{ fontSize: "13px", color: "rgba(255,255,255,.7)", background: steel, padding: "7px 14px", borderRadius: "3px" }}>{it}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* the honest bit */}
      <section className="wrap sec g21" style={{ paddingTop: "88px", paddingBottom: "88px", gap: "64px", alignItems: "center" }}>
        <Reveal>
          <div>
            <Rule label="Straight Talk" />
            <h2 style={{ fontFamily: head, fontSize: "clamp(26px,3.4vw,40px)", fontWeight: 900, letterSpacing: "-1.1px", textTransform: "uppercase", lineHeight: 1.06, marginBottom: "20px" }}>
              Yes, the yard looks like a mess.
            </h2>
            <p style={{ fontSize: "16.5px", lineHeight: 1.85, color: gray, marginBottom: "18px" }}>
              There are cars in various stages of repair sitting outside. That is what a shop looks like when it is actually working on things instead of staging a showroom.
            </p>
            <p style={{ fontSize: "16.5px", lineHeight: 1.85, color: gray }}>
              What you will not find here is a service advisor with a tablet walking you through a color-coded inspection sheet designed to sell you four things you do not need. You will find Hoang, you will get a number, and the number will be lower than the shop with the nice lobby.
            </p>
          </div>
        </Reveal>
        <Reveal delay={.1}>
          <div style={{ background: paper, border: `1px solid ${line}`, borderRadius: "8px", padding: "34px" }}>
            {[
              ["No appointment needed", "For most work. Bring it by during business hours."],
              ["You talk to the mechanic", "Not a middleman working on commission."],
              ["Price before the work", "You approve it before anything gets taken apart."],
              ["Open Saturday", "So you do not burn a vacation day on a brake job."],
            ].map((x, i) => (
              <div key={i} style={{ display: "flex", gap: "16px", padding: "16px 0", borderTop: i === 0 ? "none" : `1px solid ${line}` }}>
                <span style={{ fontFamily: head, color: amber, fontSize: "17px", fontWeight: 900, lineHeight: 1.3 }}>&#10003;</span>
                <div>
                  <p style={{ fontFamily: head, fontSize: "16px", fontWeight: 700, marginBottom: "4px" }}>{x[0]}</p>
                  <p style={{ fontSize: "14px", lineHeight: 1.6, color: gray }}>{x[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* timeline */}
      <section id="history" style={{ background: paper, borderTop: `1px solid ${line}`, borderBottom: `1px solid ${line}` }}>
        <div className="wrap sec" style={{ paddingTop: "84px", paddingBottom: "84px" }}>
          <Reveal>
            <Rule label="History" />
            <h2 style={{ fontFamily: head, fontSize: "clamp(28px,3.8vw,44px)", fontWeight: 900, letterSpacing: "-1.2px", textTransform: "uppercase", marginBottom: "36px" }}>
              Four decades, one address
            </h2>
          </Reveal>
          <Reveal delay={.08}>
            <div style={{ display: "flex", gap: "6px", marginBottom: "28px", flexWrap: "wrap" }}>
              {TIMELINE.map((t, i) => (
                <button key={i} onClick={() => setTl(i)}
                  style={{
                    fontFamily: head, fontSize: "15px", fontWeight: 800, letterSpacing: "0px",
                    padding: "12px 20px", borderRadius: "4px", cursor: "pointer",
                    background: tl === i ? ink : "transparent",
                    color: tl === i ? amber : gray,
                    border: `1px solid ${tl === i ? ink : line}`,
                    transition: "all .2s",
                  }}>{t.y}</button>
              ))}
            </div>
            <div key={tl} className="fade" style={{ borderLeft: `4px solid ${amber}`, paddingLeft: "26px", minHeight: "100px" }}>
              <p style={{ fontFamily: head, fontSize: "clamp(21px,2.6vw,28px)", fontWeight: 800, letterSpacing: "-.5px", marginBottom: "10px" }}>{TIMELINE[tl].t}</p>
              <p style={{ fontSize: "16px", lineHeight: 1.75, color: gray, maxWidth: "620px" }}>{TIMELINE[tl].d}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* reviews */}
      <section id="reviews" className="wrap sec" style={{ paddingTop: "88px", paddingBottom: "88px" }}>
        <Reveal>
          <Rule label="What Customers Say" />
          <h2 style={{ fontFamily: head, fontSize: "clamp(28px,3.8vw,44px)", fontWeight: 900, letterSpacing: "-1.2px", textTransform: "uppercase", marginBottom: "36px" }}>
            The same people, for decades
          </h2>
        </Reveal>
        <div style={{ columnCount: 2, columnGap: "18px" }} className="revcols">
          {REVIEWS.map((r, i) => (
            <div key={i} style={{ breakInside: "avoid", marginBottom: "18px" }}>
              <Reveal delay={(i % 2) * .06}>
                <div style={{ border: `1px solid ${line}`, borderRadius: "8px", padding: "28px", transition: "all .3s", background: "#fff" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = amber; e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,.06)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = line; e.currentTarget.style.boxShadow = "none"; }}>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "14px" }}>
                    {Array(5).fill(0).map((_, j) => <span key={j} style={{ color: amber, fontSize: "14px" }}>&#9733;</span>)}
                  </div>
                  <p style={{ fontSize: "15.5px", lineHeight: 1.75, marginBottom: "16px" }}>{r.t}</p>
                  <p style={{ fontFamily: head, fontSize: "13px", fontWeight: 700, letterSpacing: ".4px", textTransform: "uppercase", color: gray }}>{r.n} &middot; {r.s}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
        <style>{`@media(max-width:900px){.revcols{column-count:1!important}}`}</style>
      </section>

      {/* visit */}
      <section id="visit" style={{ background: ink, position: "relative", overflow: "hidden" }}>
        <div className="hatch" style={{ position: "absolute", inset: 0, opacity: .4 }} />
        <div className="wrap sec g2" style={{ paddingTop: "88px", paddingBottom: "88px", gap: "60px", alignItems: "center", position: "relative", zIndex: 1 }}>
          <Reveal>
            <div>
              <Rule label="Come By" />
              <h2 style={{ fontFamily: head, fontSize: "clamp(30px,4.2vw,48px)", fontWeight: 900, letterSpacing: "-1.5px", textTransform: "uppercase", color: "#fff", lineHeight: 1.02, marginBottom: "20px" }}>
                Bring it in.<br />We&rsquo;ll take a look.
              </h2>
              <p style={{ fontSize: "16.5px", lineHeight: 1.8, color: "rgba(255,255,255,.55)", marginBottom: "30px" }}>
                No appointment needed for most work. Call first if it is a big job so we can make sure there is a bay open.
              </p>
              <a href={`tel:${TEL}`} style={{ fontFamily: head, display: "inline-block", background: amber, color: ink, padding: "18px 38px", fontSize: "17px", fontWeight: 900, letterSpacing: ".4px", borderRadius: "4px", transition: "all .25s" }}
                onMouseEnter={e => e.target.style.transform = "translateY(-2px)"} onMouseLeave={e => e.target.style.transform = "none"}>
                {PHONE}
              </a>
            </div>
          </Reveal>
          <Reveal delay={.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {[
                { l: "Address", v: ADDR, link: MAPS, linkText: "Open in Maps" },
                { l: "Hours", v: "Mon \u2013 Sat: 9:00 AM \u2013 5:00 PM\nSunday: Closed" },
                { l: "Phone", v: PHONE },
                { l: "Email", v: EMAIL },
                { l: "Owner", v: "Hoang Van \u00b7 Family owned since 1997" },
              ].map((x, i) => (
                <div key={i} style={{ borderBottom: i < 4 ? "1px solid rgba(255,255,255,.08)" : "none", paddingBottom: i < 4 ? "20px" : 0 }}>
                  <p style={{ fontFamily: head, fontSize: "11px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,.32)", marginBottom: "7px" }}>{x.l}</p>
                  {x.v.split("\n").map((ln, j) => (
                    <p key={j} style={{ fontSize: "15.5px", color: "#fff", lineHeight: 1.6 }}>{ln}</p>
                  ))}
                  {x.link && <a href={x.link} target="_blank" rel="noreferrer" style={{ fontSize: "13.5px", color: amber, fontWeight: 600, display: "inline-block", marginTop: "6px", borderBottom: `1px solid ${amberDim}` }}>{x.linkText} &rarr;</a>}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <footer style={{ background: "#0E1012", padding: "40px 0 30px" }}>
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "18px" }}>
          <Mark light />
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,.25)" }}>&copy; 2026 A-1 Automotive &amp; Repair &middot; Austin, TX</p>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,.25)" }}>Website by <span style={{ color: amber, fontWeight: 600 }}>Resite</span></p>
        </div>
      </footer>

      <div className="scall" style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 150, background: ink, borderTop: `2px solid ${amber}`, padding: "10px 14px", gap: "10px" }}>
        <a href={`tel:${TEL}`} style={{ flex: 1, fontFamily: head, background: amber, color: ink, padding: "13px", borderRadius: "4px", textAlign: "center", fontWeight: 900, fontSize: "15px" }}>Call Now</a>
        <a href={MAPS} target="_blank" rel="noreferrer" style={{ flex: 1, fontFamily: head, color: "#fff", padding: "13px", borderRadius: "4px", textAlign: "center", fontWeight: 700, fontSize: "15px", border: "1.5px solid rgba(255,255,255,.22)" }}>Directions</a>
      </div>
    </div>
  );
}
