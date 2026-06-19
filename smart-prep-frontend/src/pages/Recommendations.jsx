import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TrendingUp, TrendingDown, Minus, ArrowUpRight, Sparkles } from "lucide-react";
import API from "../api/axios";

const STATUS = {
  "Proficient": { icon:TrendingUp, color:"#34d399", bg:"#0a1a12", border:"#0f3b25" },
  "Progressing": { icon:Minus, color:"#fbbf24", bg:"#1a1506", border:"#3b2f08" },
  "Needs Work": { icon:TrendingDown, color:"#f87171", bg:"#1a0f0f", border:"#3b1f1f" },
};

const card = { background:"#0f1117", border:"1px solid #1a1d27", borderRadius:"18px" };
const eyebrow = { color:"#3f4860", fontSize:"11px", fontWeight:"700", letterSpacing:"0.08em", textTransform:"uppercase" };

export default function Recommendations() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/recommendations").then(r=>setData(r.data)).catch(console.error).finally(()=>setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ color:"#3f4860", fontSize:"14px" }}>Analyzing your performance...</div>
    </div>
  );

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
            <Sparkles size={14} color="#a5b4fc" />
            <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontWeight:"600" }}>Recommendations</span>
          </div>
          <h1 style={{ color:"#f8fafc", fontSize:"32px", fontWeight:"800", margin:"0 0 10px", letterSpacing:"-1px", lineHeight:1.15 }}>
            Know exactly what to study next
          </h1>
          <p style={{ color:"#8a93a8", fontSize:"15px", margin:0, maxWidth:"480px", lineHeight:1.6 }}>
            {data?.totalAttempts > 0 ? `Based on ${data.totalAttempts} assessments across ${data.categoriesAttempted} categories.` : "Complete assessments to unlock personalized, rule-based recommendations."}
          </p>
        </div>
      </div>

      {/* Overall Insight */}
      {data?.overallInsight && (
        <div style={{ ...card, padding:"24px 28px", marginBottom:"24px", borderLeft:"3px solid #6366f1" }}>
          <div style={{ ...eyebrow, marginBottom:"10px" }}>Overall Insight</div>
          <p style={{ color:"#cbd5e1", margin:0, fontSize:"14.5px", lineHeight:"1.65" }}>{data.overallInsight}</p>
          {data.overallAverage && (
            <div style={{ marginTop:"12px", color:"#818cf8", fontSize:"13px", fontWeight:"700" }}>
              Overall average: {data.overallAverage}%
            </div>
          )}
        </div>
      )}

      {/* Summary */}
      {data?.recommendations?.length > 0 && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px", marginBottom:"24px" }}>
          {[
            { label:"Proficient", value:data?.strongAreas?.length||0, color:"#34d399", desc:"Maintain with Hard questions", icon:TrendingUp },
            { label:"Progressing", value:data?.averageAreas?.length||0, color:"#fbbf24", desc:"Target Medium difficulty", icon:Minus },
            { label:"Needs Work", value:data?.weakAreas?.length||0, color:"#f87171", desc:"Start with Easy questions", icon:TrendingDown },
          ].map(s=>{
            const Icon = s.icon;
            return (
              <div key={s.label} style={{ ...card, padding:"22px" }}>
                <Icon size={17} color={s.color} style={{ marginBottom:"14px" }} />
                <div style={{ color:"#f8fafc", fontSize:"26px", fontWeight:"800" }}>{s.value}</div>
                <div style={{ color:"#8a93a8", fontSize:"13px", fontWeight:"600", marginTop:"4px" }}>{s.label}</div>
                <div style={{ color:"#3f4860", fontSize:"12px", marginTop:"4px" }}>{s.desc}</div>
              </div>
            );
          })}
        </div>
      )}

      {/* Recommendations / Empty State */}
      {!data?.recommendations?.length ? (
        <div style={{ ...card, padding:"56px 40px", textAlign:"center" }}>
          <Sparkles size={28} color="#2a3142" style={{ marginBottom:"16px" }} />
          <div style={{ color:"#5b6478", fontSize:"14.5px", marginBottom:"20px", maxWidth:"360px", margin:"0 auto 20px" }}>No assessment data yet. Complete a Technical Assessment to unlock your personalized recommendations.</div>
          <button onClick={()=>navigate("/assessment")} style={{ padding:"12px 24px", background:"linear-gradient(135deg, #6366f1, #8b5cf6)", color:"#fff", border:"none", borderRadius:"12px", fontSize:"13.5px", fontWeight:"700", cursor:"pointer", display:"inline-flex", alignItems:"center", gap:"8px", boxShadow:"0 6px 18px rgba(99,102,241,0.3)" }}>
            Start Assessment <ArrowUpRight size={15} />
          </button>
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
          {data.recommendations.map(rec => {
            const cfg = STATUS[rec.status] || STATUS["Progressing"];
            const Icon = cfg.icon;
            return (
              <div key={rec.category} style={{ ...card, borderLeft:`3px solid ${cfg.color}66`, padding:"22px 26px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"16px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:"14px" }}>
                    <div style={{ width:"42px", height:"42px", borderRadius:"12px", background:cfg.bg, border:`1px solid ${cfg.border}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Icon size={18} color={cfg.color} strokeWidth={2} />
                    </div>
                    <div>
                      <div style={{ color:"#f1f5f9", fontSize:"16px", fontWeight:"700" }}>{rec.category}</div>
                      <div style={{ color:"#3f4860", fontSize:"12px", marginTop:"2px" }}>{rec.attempts} assessment{rec.attempts>1?"s":""} completed</div>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ color:cfg.color, fontSize:"24px", fontWeight:"800", letterSpacing:"-0.5px" }}>{rec.averageScore}%</div>
                    <div style={{ background:cfg.bg, color:cfg.color, fontSize:"10.5px", padding:"3px 9px", borderRadius:"6px", fontWeight:"700", border:`1px solid ${cfg.border}`, marginTop:"4px", display:"inline-block" }}>{rec.status}</div>
                  </div>
                </div>
                <div style={{ background:"#0a0b11", borderRadius:"12px", padding:"14px 16px", marginBottom:"14px", border:"1px solid #161922" }}>
                  <div style={{ ...eyebrow, marginBottom:"6px" }}>Action Plan</div>
                  <p style={{ color:"#8a93a8", margin:0, fontSize:"13.5px", lineHeight:"1.65" }}>{rec.advice}</p>
                </div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ color:"#3f4860", fontSize:"12.5px" }}>Suggested level: <span style={{ color:"#8a93a8", fontWeight:"600" }}>{rec.suggestedDifficulty}</span></span>
                  <button onClick={()=>navigate("/assessment")} style={{ fontSize:"12.5px", color:"#818cf8", background:"transparent", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"5px", fontWeight:"600" }}>
                    Practice now <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}