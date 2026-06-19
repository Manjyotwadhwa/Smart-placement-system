import { useState, useEffect } from "react";
import { Mic, ChevronDown, ChevronUp, Sparkles, History, Trash2, AlertCircle } from "lucide-react";
import API from "../api/axios";

const COMPANIES = ["Amazon", "Microsoft", "Google", "TCS", "Infosys", "Wipro", "Cognizant"];
const ROLES = ["Software Engineer", "Frontend Developer", "Backend Developer", "Full Stack Developer", "Data Analyst"];
const TYPE_COLORS = { DSA:"#818cf8", OOP:"#a78bfa", OS:"#fbbf24", DBMS:"#34d399", CN:"#fb923c", HR:"#f472b6", Project:"#22d3ee" };

const card = { background:"#0f1117", border:"1px solid #1a1d27", borderRadius:"18px" };
const eyebrow = { color:"#3f4860", fontSize:"11px", fontWeight:"700", letterSpacing:"0.08em", textTransform:"uppercase" };

export default function MockInterview() {
  const [company, setCompany] = useState("Amazon");
  const [role, setRole] = useState("Software Engineer");
  const [session, setSession] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [view, setView] = useState("generate"); // "generate" | "history"

  useEffect(() => { fetchHistory(); }, []);

  const fetchHistory = async () => {
    try {
      const res = await API.get("/interview");
      setHistory(res.data.sessions || []);
    } catch(e) { console.error(e); }
  };

  const generate = async () => {
    setLoading(true); setError(""); setSession(null);
    try {
      const res = await API.post("/interview/generate", { company, role });
      setSession(res.data.session);
      setExpanded(null);
      fetchHistory();
    } catch(e) {
      setError(e.response?.data?.message || "Failed to generate interview. Please try again.");
    } finally { setLoading(false); }
  };

  const loadSession = (s) => {
    setSession(s);
    setExpanded(null);
    setView("generate");
  };

  const deleteSession = async (id, e) => {
    e.stopPropagation();
    try {
      await API.delete(`/interview/${id}`);
      setHistory(h => h.filter(s => s._id !== id));
      if (session?._id === id) setSession(null);
    } catch(e) { console.error(e); }
  };

  return (
    <div style={{ padding:"40px 44px", maxWidth:"900px" }}>

      {/* Hero */}
      <div style={{
        position:"relative", borderRadius:"24px", padding:"40px",
        background:"linear-gradient(135deg, #14152a 0%, #0f1117 60%)",
        border:"1px solid #1a1d27", marginBottom:"28px", overflow:"hidden"
      }}>
        <div style={{ position:"absolute", top:"-60px", right:"-40px", width:"260px", height:"260px", borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.22), transparent 70%)" }}/>
        <div style={{ position:"relative" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
            <Mic size={14} color="#a5b4fc" />
            <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontWeight:"600" }}>AI Mock Interview</span>
          </div>
          <h1 style={{ color:"#f8fafc", fontSize:"32px", fontWeight:"800", margin:"0 0 10px", letterSpacing:"-1px", lineHeight:1.15 }}>
            Practice with AI-generated interviews
          </h1>
          <p style={{ color:"#8a93a8", fontSize:"15px", margin:"0 0 10px", maxWidth:"480px", lineHeight:1.6 }}>
              Select a company and role to generate 10 realistic interview questions with follow-ups and model answers, powered by Gemini.
            </p>
            <p style={{ color:"#3f4860", fontSize:"12px", margin:0, maxWidth:"480px" }}>
              Note: running on Gemini's free tier (20 requests/day limit). Previously generated interviews remain available under History.
            </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:"8px", marginBottom:"20px" }}>
        <button onClick={()=>setView("generate")} style={{
          padding:"8px 16px", borderRadius:"8px", fontSize:"13px", fontWeight:"600", cursor:"pointer",
          border:"1px solid", borderColor:view==="generate"?"#6366f1":"#1a1d27",
          background:view==="generate"?"#14152a":"transparent",
          color:view==="generate"?"#a5b4fc":"#5b6478"
        }}>Generate New</button>
        <button onClick={()=>setView("history")} style={{
          padding:"8px 16px", borderRadius:"8px", fontSize:"13px", fontWeight:"600", cursor:"pointer",
          border:"1px solid", borderColor:view==="history"?"#6366f1":"#1a1d27",
          background:view==="history"?"#14152a":"transparent",
          color:view==="history"?"#a5b4fc":"#5b6478", display:"flex", alignItems:"center", gap:"6px"
        }}><History size={13} /> History ({history.length})</button>
      </div>

      {view === "generate" && (
        <>
          {/* Config */}
          <div style={{ ...card, padding:"28px", marginBottom:"24px" }}>
            <div style={{ marginBottom:"22px" }}>
              <div style={{ ...eyebrow, marginBottom:"12px" }}>Company</div>
              <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
                {COMPANIES.map(c => (
                  <button key={c} onClick={()=>setCompany(c)} style={{
                    padding:"8px 16px", borderRadius:"9px", fontSize:"13px", fontWeight:"600", cursor:"pointer",
                    border:"1px solid", borderColor:company===c?"#6366f1":"#1a1d27",
                    background:company===c?"linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.12))":"#0a0b11",
                    color:company===c?"#c7d2fe":"#5b6478"
                  }}>{c}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:"24px" }}>
              <div style={{ ...eyebrow, marginBottom:"12px" }}>Role</div>
              <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
                {ROLES.map(r => (
                  <button key={r} onClick={()=>setRole(r)} style={{
                    padding:"8px 16px", borderRadius:"9px", fontSize:"13px", fontWeight:"600", cursor:"pointer",
                    border:"1px solid", borderColor:role===r?"#6366f1":"#1a1d27",
                    background:role===r?"linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.12))":"#0a0b11",
                    color:role===r?"#c7d2fe":"#5b6478"
                  }}>{r}</button>
                ))}
              </div>
            </div>

            {error && (
              <div style={{ background:"#1a0f0f", border:"1px solid #3b1f1f", color:"#f87171", padding:"12px 16px", borderRadius:"10px", marginBottom:"16px", fontSize:"13px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:"9px" }}>
                <span style={{ display:"flex", alignItems:"center", gap:"9px" }}><AlertCircle size={14} /> {error}</span>
                <button onClick={generate} style={{ background:"transparent", border:"1px solid #3b1f1f", color:"#f87171", borderRadius:"6px", padding:"4px 12px", fontSize:"12px", fontWeight:"600", cursor:"pointer", flexShrink:0 }}>Retry</button>
              </div>
            )}

            <button onClick={generate} disabled={loading} style={{
              width:"100%", padding:"14px", background: loading ? "#1f2430" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color:"#fff", border:"none", borderRadius:"13px", fontSize:"14px", fontWeight:"700",
              cursor:loading?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
              boxShadow: loading ? "none" : "0 8px 24px rgba(99,102,241,0.35)"
            }}>
              {loading ? "Generating with Gemini... this can take 5-10 seconds" : <>Generate {company} Interview <Sparkles size={15} /></>}
            </button>
          </div>

          {/* Generated Session */}
          {session && (
            <div>
              <div style={{ ...card, padding:"20px 26px", marginBottom:"16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <h2 style={{ color:"#f8fafc", margin:"0 0 4px", fontSize:"17px", fontWeight:"700" }}>{session.company} — {session.role}</h2>
                  <p style={{ color:"#3f4860", margin:0, fontSize:"12.5px" }}>{session.questions?.length} questions generated</p>
                </div>
                <Mic size={20} color="#a5b4fc" />
              </div>

              {session.questions?.map((q, i) => (
                <div key={q._id || i} style={{ ...card, marginBottom:"10px" }}>
                  <button onClick={()=>setExpanded(expanded===i?null:i)} style={{ width:"100%", padding:"16px 22px", display:"flex", justifyContent:"space-between", alignItems:"flex-start", background:"transparent", border:"none", cursor:"pointer", textAlign:"left", gap:"12px" }}>
                    <div style={{ flex:1 }}>
                      <span style={{ background:`${TYPE_COLORS[q.type]||"#5b6478"}1a`, color:TYPE_COLORS[q.type]||"#5b6478", fontSize:"10px", fontWeight:"700", padding:"3px 8px", borderRadius:"5px", marginBottom:"8px", display:"inline-block", textTransform:"uppercase", letterSpacing:"0.06em" }}>{q.type}</span>
                      <div style={{ color:"#cbd5e1", fontSize:"13.5px", lineHeight:"1.55" }}>{q.question}</div>
                    </div>
                    {expanded===i ? <ChevronUp size={15} color="#3f4860" /> : <ChevronDown size={15} color="#3f4860" />}
                  </button>
                  {expanded===i && (
                    <div style={{ padding:"0 22px 18px" }}>
                      {q.followUp && (
                        <div style={{ background:"#0a0b11", border:"1px solid #161922", borderRadius:"10px", padding:"12px 14px", marginBottom:"10px" }}>
                          <div style={{ color:"#fbbf24", fontSize:"10.5px", fontWeight:"700", marginBottom:"5px", textTransform:"uppercase", letterSpacing:"0.06em" }}>Follow-up</div>
                          <div style={{ color:"#8a93a8", fontSize:"12.5px", lineHeight:"1.6" }}>{q.followUp}</div>
                        </div>
                      )}
                      <div style={{ background:"#0a0b11", border:"1px solid #161922", borderRadius:"10px", padding:"12px 14px" }}>
                        <div style={{ color:"#34d399", fontSize:"10.5px", fontWeight:"700", marginBottom:"5px", textTransform:"uppercase", letterSpacing:"0.06em" }}>Model Answer</div>
                        <div style={{ color:"#8a93a8", fontSize:"12.5px", lineHeight:"1.65" }}>{q.modelAnswer}</div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {view === "history" && (
        <div style={card}>
          {history.length === 0 ? (
            <div style={{ padding:"48px 24px", textAlign:"center", color:"#2a3142", fontSize:"13.5px" }}>No interview sessions yet. Generate one to see it here.</div>
          ) : (
            history.map((s, i) => (
              <div key={s._id} onClick={()=>loadSession(s)} style={{
                padding:"16px 22px", borderBottom: i<history.length-1?"1px solid #0f1117":"none",
                cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center"
              }}
                onMouseEnter={e=>e.currentTarget.style.background="#0a0b11"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}
              >
                <div>
                  <div style={{ color:"#e2e8f0", fontSize:"14px", fontWeight:"600" }}>{s.company} — {s.role}</div>
                  <div style={{ color:"#3f4860", fontSize:"11.5px", marginTop:"3px" }}>{s.questions?.length} questions • {new Date(s.createdAt).toLocaleDateString()}</div>
                </div>
                <button onClick={(e)=>deleteSession(s._id, e)} style={{ background:"transparent", border:"none", color:"#3f4860", cursor:"pointer", padding:"6px" }}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}