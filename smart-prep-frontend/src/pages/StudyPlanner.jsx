import { useState, useEffect } from "react";
import { Clock, BookOpen, AlertCircle, CalendarRange, Sparkles } from "lucide-react";
import API from "../api/axios";

const PRIORITY_STYLE = {
  High: { color:"#f87171", bg:"#1a0f0f", border:"#3b1f1f" },
  Medium: { color:"#fbbf24", bg:"#1a1506", border:"#3b2f08" },
  Low: { color:"#34d399", bg:"#0a1a12", border:"#0f3b25" },
};

const card = { background:"#0f1117", border:"1px solid #1a1d27", borderRadius:"18px" };
const eyebrow = { color:"#3f4860", fontSize:"11px", fontWeight:"700", letterSpacing:"0.08em", textTransform:"uppercase" };

export default function StudyPlanner() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hours, setHours] = useState(2);
  const [weakAreas, setWeakAreas] = useState([]);
  const [pendingTopics, setPendingTopics] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchContext = async () => {
      try {
        const [recs, dsa] = await Promise.all([API.get("/recommendations"), API.get("/dsa/pending")]);
        setWeakAreas(recs.data.weakAreas?.map(w=>w.category)||[]);
        setPendingTopics(dsa.data.pendingTopics||[]);
      } catch(e) { console.error(e); }
    };
    fetchContext();
  }, []);

  const generatePlan = async () => {
    setLoading(true); setError(""); setPlan(null);
    try {
      const res = await API.post("/ai/study-plan", { weakAreas, pendingTopics, hoursAvailable: hours });
      setPlan(res.data.plan);
    } catch(e) {
      setError("Failed to generate plan. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div style={{ padding:"40px 44px", maxWidth:"840px" }}>

      {/* Hero */}
      <div style={{
        position:"relative", borderRadius:"24px", padding:"40px",
        background:"linear-gradient(135deg, #14152a 0%, #0f1117 60%)",
        border:"1px solid #1a1d27", marginBottom:"28px", overflow:"hidden"
      }}>
        <div style={{ position:"absolute", top:"-60px", right:"-40px", width:"260px", height:"260px", borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.22), transparent 70%)" }}/>
        <div style={{ position:"relative" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
            <CalendarRange size={14} color="#a5b4fc" />
            <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontWeight:"600" }}>Study Planner</span>
          </div>
          <h1 style={{ color:"#f8fafc", fontSize:"32px", fontWeight:"800", margin:"0 0 10px", letterSpacing:"-1px", lineHeight:1.15 }}>
            A structured plan for today
          </h1>
          <p style={{ color:"#8a93a8", fontSize:"15px", margin:0, maxWidth:"460px", lineHeight:1.6 }}>
            Generate a rule-based daily schedule built from your weak areas and pending revision topics.
          </p>
        </div>
      </div>

      {/* Config Card */}
      <div style={{ ...card, padding:"32px", marginBottom:"24px" }}>
        <div style={{ marginBottom:"24px" }}>
          <div style={{ ...eyebrow, marginBottom:"14px" }}>Hours available today</div>
          <div style={{ display:"flex", alignItems:"center", gap:"20px" }}>
            <input type="range" min="1" max="8" value={hours} onChange={e=>setHours(Number(e.target.value))} style={{ flex:1, accentColor:"#6366f1", cursor:"pointer" }}/>
            <span style={{ color:"#f8fafc", fontSize:"18px", fontWeight:"800", minWidth:"60px" }}>{hours} {hours===1?"hr":"hrs"}</span>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", color:"#2a3142", fontSize:"11.5px", marginTop:"6px" }}>
            <span>1 hr</span><span>4 hrs</span><span>8 hrs</span>
          </div>
        </div>

        {weakAreas.length > 0 && (
          <div style={{ marginBottom:"18px" }}>
            <div style={{ ...eyebrow, marginBottom:"10px" }}>Weak areas detected</div>
            <div style={{ display:"flex", gap:"6px", flexWrap:"wrap" }}>
              {weakAreas.map(w=>(
                <span key={w} style={{ background:"#1a0f0f", color:"#f87171", fontSize:"12px", padding:"5px 12px", borderRadius:"7px", border:"1px solid #3b1f1f" }}>{w}</span>
              ))}
            </div>
          </div>
        )}

        {pendingTopics.length > 0 && (
          <div style={{ marginBottom:"22px" }}>
            <div style={{ ...eyebrow, marginBottom:"10px" }}>Pending revision topics ({pendingTopics.length})</div>
            <div style={{ display:"flex", gap:"6px", flexWrap:"wrap" }}>
              {pendingTopics.slice(0,8).map(t=>(
                <span key={t} style={{ background:"#14152a", color:"#818cf8", fontSize:"12px", padding:"5px 12px", borderRadius:"7px", border:"1px solid #2a2d5a" }}>{t}</span>
              ))}
              {pendingTopics.length>8 && <span style={{ color:"#3f4860", fontSize:"12px", padding:"5px 12px" }}>+{pendingTopics.length-8} more</span>}
            </div>
          </div>
        )}

        {weakAreas.length === 0 && pendingTopics.length === 0 && (
          <div style={{ display:"flex", alignItems:"center", gap:"10px", background:"#0a0b11", border:"1px solid #161922", borderRadius:"12px", padding:"14px 16px", marginBottom:"20px" }}>
            <AlertCircle size={15} color="#3f4860" />
            <span style={{ color:"#5b6478", fontSize:"13px" }}>Complete some assessments and mark revision topics to get a more accurate study plan.</span>
          </div>
        )}

        {error && (
          <div style={{ background:"#1a0f0f", border:"1px solid #3b1f1f", color:"#f87171", padding:"12px 16px", borderRadius:"10px", marginBottom:"18px", fontSize:"13.5px" }}>{error}</div>
        )}

        <button onClick={generatePlan} disabled={loading} style={{
          width:"100%", padding:"15px", background: loading ? "#1f2430" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color:"#fff", border:"none", borderRadius:"14px", fontSize:"14.5px", fontWeight:"700",
          cursor:loading?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
          boxShadow: loading ? "none" : "0 8px 24px rgba(99,102,241,0.35)"
        }}>
          {loading ? "Generating plan..." : <>Generate {hours}-Hour Study Plan <Sparkles size={15} /></>}
        </button>
      </div>

      {/* Plan */}
      {plan && (
        <div>
          <div style={{ ...card, padding:"22px 26px", marginBottom:"20px", borderLeft:"3px solid #6366f1" }}>
            <div style={{ color:"#cbd5e1", fontSize:"14.5px", lineHeight:"1.55", fontWeight:"500" }}>{plan.greeting}</div>
            <div style={{ color:"#3f4860", fontSize:"12.5px", marginTop:"10px" }}>Today's tip: {plan.tip}</div>
          </div>

          <div style={{ ...eyebrow, marginBottom:"14px" }}>Today's Schedule — {plan.totalHours} session{plan.totalHours>1?"s":""}</div>

          {plan.sessions?.map((session, i) => {
            const ps = PRIORITY_STYLE[session.priority] || PRIORITY_STYLE.Medium;
            return (
              <div key={i} style={{ ...card, marginBottom:"10px", borderLeft:`3px solid ${ps.color}66` }}>
                <div style={{ padding:"20px 24px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"14px" }}>
                    <div>
                      <div style={{ color:"#f1f5f9", fontSize:"16px", fontWeight:"700", marginBottom:"6px" }}>{session.topic}</div>
                      <div style={{ display:"flex", alignItems:"center", gap:"14px" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:"5px", color:"#3f4860", fontSize:"12px" }}>
                          <Clock size={11} /> {session.time}
                        </div>
                        <span style={{ background:"#14152a", color:"#818cf8", fontSize:"10.5px", padding:"2px 9px", borderRadius:"6px" }}>{session.category}</span>
                      </div>
                    </div>
                    <span style={{ background:ps.bg, color:ps.color, fontSize:"10.5px", padding:"3px 10px", borderRadius:"6px", fontWeight:"700", border:`1px solid ${ps.border}`, flexShrink:0 }}>{session.priority} Priority</span>
                  </div>
                  <div style={{ color:"#3f4860", fontSize:"12px", marginBottom:"12px" }}>
                    <BookOpen size={11} style={{ marginRight:"6px", verticalAlign:"middle" }} />
                    {session.resources}
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:"5px" }}>
                    {session.tasks?.map((task,j) => (
                      <div key={j} style={{ display:"flex", alignItems:"flex-start", gap:"10px" }}>
                        <span style={{ width:"5px", height:"5px", borderRadius:"50%", background:"#2a3142", marginTop:"7px", flexShrink:0 }}/>
                        <span style={{ color:"#8a93a8", fontSize:"13px", lineHeight:"1.55" }}>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}