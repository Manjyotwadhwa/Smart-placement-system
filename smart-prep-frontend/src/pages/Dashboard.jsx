import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  TrendingUp, BookOpenCheck, ListChecks, AlertTriangle,
  ArrowUpRight, Flame, Target, Sparkles
} from "lucide-react";
import API from "../api/axios";

const CAT_COLORS = { DSA:"#818cf8", Aptitude:"#fbbf24", "Core CS":"#a78bfa", Verbal:"#34d399", Coding:"#22d3ee" };

const StatCard = ({ icon: Icon, label, value, sub, gradient }) => (
  <div style={{ background:"#0f1117", border:"1px solid #1a1d27", borderRadius:"18px", padding:"24px" }}>
    <div style={{
      width:"42px", height:"42px", borderRadius:"12px", background:gradient,
      display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"18px"
    }}>
      <Icon size={20} color="#fff" strokeWidth={2} />
    </div>
    <div style={{ color:"#f8fafc", fontSize:"30px", fontWeight:"800", letterSpacing:"-1px", lineHeight:1 }}>{value}</div>
    <div style={{ color:"#5b6478", fontSize:"13px", fontWeight:"500", marginTop:"8px" }}>{label}</div>
    {sub && <div style={{ color:"#2a3142", fontSize:"12px", marginTop:"4px" }}>{sub}</div>}
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState({ dsa:null, recs:null, results:[], streak:null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get("/dsa"), API.get("/recommendations"),
      API.get("/quiz/my-results"), API.get("/streak").catch(() => ({ data: null })),
    ]).then(([d, r, q, s]) => {
      setData({ dsa:d.data, recs:r.data, results:q.data.results||[], streak:s.data });
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ color:"#3f4860", fontSize:"14px" }}>Loading your dashboard...</div>
    </div>
  );

  const { dsa, recs, results, streak } = data;
  const totalQ = results.length;
  const avgScore = totalQ > 0 ? (results.reduce((a,r) => a+r.score, 0)/totalQ).toFixed(1) : null;
  const bestScore = totalQ > 0 ? Math.max(...results.map(r=>r.score)) : null;

  const catMap = {};
  results.forEach(r => { if(!catMap[r.category]) catMap[r.category]=[]; catMap[r.category].push(r.score); });
  const catAvgs = Object.entries(catMap).map(([cat,scores]) => ({ cat, avg: Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) })).sort((a,b)=>b.avg-a.avg);

  // Interview Readiness Score — transparent formula, no black box
  // 45% average score + 35% revision completion + streak bonus (max 10) - weak area penalty
  const dsaCompletion = dsa ? (dsa.completed / dsa.totalTopics) * 100 : 0;
  const streakBonus = Math.min(streak?.currentStreak || 0, 10) * 2;
  const weakPenalty = (recs?.weakAreas?.length || 0) * 5;
  const readinessScore = totalQ === 0 ? 0 : Math.max(0, Math.min(100, Math.round(
    (parseFloat(avgScore) * 0.45) + (dsaCompletion * 0.35) + streakBonus - weakPenalty
  )));
  const readinessLabel = totalQ === 0 ? "Get Started" : readinessScore >= 75 ? "Interview Ready" : readinessScore >= 50 ? "On Track" : "Needs Focus";
  const readinessColor = readinessScore >= 75 ? "#34d399" : readinessScore >= 50 ? "#fbbf24" : "#f87171";

  // Assessment history, sorted oldest to newest, last 10 for the trend chart
  const sortedResults = [...results].sort((a,b) => new Date(a.createdAt) - new Date(b.createdAt)).slice(-10);

  const card = { background:"#0f1117", border:"1px solid #1a1d27", borderRadius:"18px" };
  const eyebrow = { color:"#3f4860", fontSize:"11px", fontWeight:"700", letterSpacing:"0.08em", textTransform:"uppercase" };

  return (
    <div style={{ padding:"40px 44px", maxWidth:"1240px" }}>

      {/* Hero */}
      <div style={{
        position:"relative", borderRadius:"24px", padding:"40px 40px",
        background:"linear-gradient(135deg, #14152a 0%, #0f1117 60%)",
        border:"1px solid #1a1d27", marginBottom:"32px", overflow:"hidden"
      }}>
        <div style={{
          position:"absolute", top:"-60px", right:"-60px", width:"280px", height:"280px",
          borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
        }}/>
        <div style={{ position:"relative", display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:"20px" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
              <Sparkles size={14} color="#a5b4fc" />
              <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontWeight:"600" }}>
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </span>
            </div>
            <h1 style={{ color:"#f8fafc", fontSize:"34px", fontWeight:"800", margin:"0 0 10px", letterSpacing:"-1px", lineHeight:1.1 }}>
              Welcome back, {user?.name?.split(" ")[0]}
            </h1>
            <p style={{ color:"#8a93a8", fontSize:"15px", margin:0, maxWidth:"440px", lineHeight:1.5 }}>
              {totalQ === 0 ? "Take your first assessment to start building your placement readiness profile." : `You've completed ${totalQ} assessment${totalQ>1?"s":""} with an average score of ${avgScore}%. Keep the momentum going.`}
            </p>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:"24px", flexShrink:0 }}>
            <div style={{ textAlign:"center" }}>
              <div style={{ fontSize:"40px", fontWeight:"900", letterSpacing:"-1.5px", color:readinessColor, lineHeight:1 }}>{readinessScore}</div>
              <div style={{ background:`${readinessColor}18`, color:readinessColor, fontSize:"10.5px", padding:"3px 10px", borderRadius:"99px", fontWeight:"700", marginTop:"6px" }}>{readinessLabel}</div>
            </div>
            <button onClick={() => navigate("/assessment")} style={{
              display:"flex", alignItems:"center", gap:"8px", padding:"13px 22px",
              background:"linear-gradient(135deg, #6366f1, #8b5cf6)", color:"#fff", border:"none",
              borderRadius:"12px", fontSize:"14px", fontWeight:"700", cursor:"pointer",
              boxShadow:"0 8px 24px rgba(99,102,241,0.35)"
            }}>
              Start Assessment <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Streak */}
      {streak && streak.currentStreak > 0 && (
        <div style={{ ...card, padding:"20px 24px", marginBottom:"24px", display:"flex", alignItems:"center", gap:"20px", flexWrap:"wrap" }}>
          <div style={{
            background:"linear-gradient(135deg, #f59e0b22, #f59e0b08)", border:"1px solid #f59e0b33",
            borderRadius:"12px", padding:"10px 16px", display:"flex", alignItems:"center", gap:"10px"
          }}>
            <Flame size={20} color="#fbbf24" fill="#fbbf24" fillOpacity={0.2} />
            <span style={{ color:"#fbbf24", fontSize:"20px", fontWeight:"800" }}>{streak.currentStreak}</span>
            <span style={{ color:"#9a7d2e", fontSize:"13px", fontWeight:"500" }}>day streak</span>
          </div>
          <div style={{ display:"flex", gap:"5px" }}>
            {["S","M","T","W","T","F","S"].map((d,i) => (
              <div key={i} style={{
                width:"30px", height:"30px", borderRadius:"8px",
                background:streak.weekActivity?.[i] ? "linear-gradient(135deg,#34d399,#10b981)" : "#161922",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:"10px", fontWeight:"700", color:streak.weekActivity?.[i] ? "#fff" : "#2a3142"
              }}>{d}</div>
            ))}
          </div>
          <span style={{ color:"#3f4860", fontSize:"13px", marginLeft:"auto" }}>Longest streak: <strong style={{ color:"#8a93a8" }}>{streak.longestStreak} days</strong></span>
        </div>
      )}

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"18px", marginBottom:"24px" }}>
        <StatCard icon={BookOpenCheck} label="Assessments completed" value={totalQ} sub={bestScore ? `Best score: ${bestScore}%` : "No attempts yet"} gradient="linear-gradient(135deg,#6366f1,#4f46e5)" />
        <StatCard icon={TrendingUp} label="Average score" value={avgScore ? `${avgScore}%` : "—"} sub="Across all categories" gradient="linear-gradient(135deg,#34d399,#10b981)" />
        <StatCard icon={ListChecks} label="Topics revised" value={`${dsa?.completed||0}/15`} sub={`${dsa?.completionPercentage||"0%"} complete`} gradient="linear-gradient(135deg,#fbbf24,#f59e0b)" />
        <StatCard icon={AlertTriangle} label="Focus areas" value={recs?.weakAreas?.length || 0} sub={recs?.weakAreas?.length ? recs.weakAreas.map(w=>w.category).join(", ") : "All on track"} gradient="linear-gradient(135deg,#f87171,#ef4444)" />
      </div>

      {/* Main Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px", marginBottom:"20px" }}>
        <div style={{ ...card, padding:"28px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"22px" }}>
            <div>
              <div style={eyebrow}>Performance</div>
              <h3 style={{ color:"#f8fafc", fontSize:"17px", fontWeight:"700", margin:"4px 0 0" }}>Category breakdown</h3>
            </div>
            <Target size={18} color="#2a3142" />
          </div>
          {catAvgs.length > 0 ? catAvgs.map(({cat,avg}) => (
            <div key={cat} style={{ marginBottom:"16px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"7px" }}>
                <span style={{ color:"#8a93a8", fontSize:"13.5px", fontWeight:"500" }}>{cat}</span>
                <span style={{ color:avg>=75?"#34d399":avg>=50?"#fbbf24":"#f87171", fontSize:"13.5px", fontWeight:"700" }}>{avg}%</span>
              </div>
              <div style={{ background:"#161922", borderRadius:"99px", height:"6px" }}>
                <div style={{ width:`${avg}%`, height:"100%", background:CAT_COLORS[cat]||"#818cf8", borderRadius:"99px", transition:"width 0.8s ease" }}/>
              </div>
            </div>
          )) : (
            <div style={{ textAlign:"center", padding:"40px 0", color:"#2a3142", fontSize:"14px" }}>Complete an assessment to see your performance breakdown</div>
          )}
        </div>

        <div style={{ ...card, padding:"28px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"22px" }}>
            <div>
              <div style={eyebrow}>Progress</div>
              <h3 style={{ color:"#f8fafc", fontSize:"17px", fontWeight:"700", margin:"4px 0 0" }}>Revision tracker</h3>
            </div>
            <span style={{ background:"#161922", color:"#818cf8", fontSize:"12px", padding:"4px 12px", borderRadius:"99px", fontWeight:"600" }}>{dsa?.completionPercentage||"0%"}</span>
          </div>
          <div style={{ background:"#161922", borderRadius:"99px", height:"8px", marginBottom:"20px" }}>
            <div style={{ width:dsa?.completionPercentage||"0%", height:"100%", background:"linear-gradient(90deg,#6366f1,#8b5cf6)", borderRadius:"99px", transition:"width 0.8s ease" }}/>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"10px", marginBottom:"20px" }}>
            {[{label:"Done",val:dsa?.completed||0,c:"#34d399"},{label:"Active",val:dsa?.inProgress||0,c:"#fbbf24"},{label:"Pending",val:dsa?.pending||0,c:"#5b6478"}].map(i=>(
              <div key={i.label} style={{ background:"#0a0b11", borderRadius:"12px", padding:"14px", border:"1px solid #161922", textAlign:"center" }}>
                <div style={{ color:i.c, fontSize:"22px", fontWeight:"800" }}>{i.val}</div>
                <div style={{ color:"#3f4860", fontSize:"11px", marginTop:"3px" }}>{i.label}</div>
              </div>
            ))}
          </div>
          <button onClick={()=>navigate("/revision")} style={{
            width:"100%", padding:"11px", background:"#161922", border:"1px solid #1f2430",
            color:"#a5b4fc", borderRadius:"10px", cursor:"pointer", fontSize:"13.5px", fontWeight:"600",
            display:"flex", alignItems:"center", justifyContent:"center", gap:"6px"
          }}>
            Open Revision Tracker <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      {/* Assessment History */}
      <div style={{ ...card, padding:"28px", marginBottom:"20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"22px" }}>
          <div>
            <div style={eyebrow}>Assessment History</div>
            <h3 style={{ color:"#f8fafc", fontSize:"17px", fontWeight:"700", margin:"4px 0 0" }}>Score trend over time</h3>
          </div>
          <TrendingUp size={18} color="#2a3142" />
        </div>
        {sortedResults.length > 0 ? (
          <>
            <div style={{ display:"flex", alignItems:"flex-end", gap:"8px", height:"140px", paddingBottom:"4px" }}>
              {sortedResults.map((r) => (
                <div key={r._id} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", height:"100%", gap:"6px" }}>
                  <span style={{ fontSize:"11px", color:"#5b6478", fontWeight:"600" }}>{r.score}%</span>
                  <div style={{
                    width:"100%", maxWidth:"36px", borderRadius:"6px 6px 0 0",
                    height:`${Math.max(r.score, 4)}%`,
                    background: r.score>=75 ? "linear-gradient(180deg,#34d399,#10b981)" : r.score>=50 ? "linear-gradient(180deg,#fbbf24,#d97706)" : "linear-gradient(180deg,#f87171,#dc2626)",
                  }}/>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:"10px", borderTop:"1px solid #161922", paddingTop:"10px" }}>
              <span style={{ color:"#2a3142", fontSize:"11.5px" }}>{new Date(sortedResults[0]?.createdAt).toLocaleDateString()}</span>
              <span style={{ color:"#2a3142", fontSize:"11.5px" }}>{new Date(sortedResults[sortedResults.length-1]?.createdAt).toLocaleDateString()}</span>
            </div>
          </>
        ) : (
          <div style={{ textAlign:"center", padding:"40px 0", color:"#2a3142", fontSize:"14px" }}>Complete a few assessments to see your score trend</div>
        )}
      </div>

      {/* Bottom Row */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px" }}>
        <div style={{ ...card, padding:"28px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"18px" }}>
            <h3 style={{ color:"#f8fafc", fontSize:"15px", fontWeight:"700", margin:0 }}>Recent assessments</h3>
            <button onClick={()=>navigate("/assessment")} style={{ fontSize:"12.5px", color:"#818cf8", background:"transparent", border:"none", cursor:"pointer", fontWeight:"600" }}>Start new →</button>
          </div>
          {results.length > 0 ? (
            <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
              {results.slice(0,5).map(r => (
                <div key={r._id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 14px", background:"#0a0b11", borderRadius:"12px", border:"1px solid #161922" }}>
                  <div>
                    <div style={{ color:"#cbd5e1", fontSize:"13px", fontWeight:"600" }}>{r.category}</div>
                    <div style={{ color:"#3f4860", fontSize:"11.5px", marginTop:"2px" }}>{r.correctAnswers}/{r.totalQuestions} correct</div>
                  </div>
                  <span style={{ color:r.score>=75?"#34d399":r.score>=50?"#fbbf24":"#f87171", fontSize:"16px", fontWeight:"800" }}>{r.score}%</span>
                </div>
              ))}
            </div>
          ) : <div style={{ textAlign:"center", padding:"32px 0", color:"#2a3142", fontSize:"13.5px" }}>No assessments yet</div>}
        </div>

        <div style={{ ...card, padding:"28px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"18px" }}>
            <h3 style={{ color:"#f8fafc", fontSize:"15px", fontWeight:"700", margin:0 }}>Priority actions</h3>
            <button onClick={()=>navigate("/recommendations")} style={{ fontSize:"12.5px", color:"#818cf8", background:"transparent", border:"none", cursor:"pointer", fontWeight:"600" }}>View all →</button>
          </div>
          {recs?.recommendations?.length > 0 ? (
            <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
              {recs.recommendations.slice(0,4).map(rec => {
                const color = rec.status==="Proficient"?"#34d399":rec.status==="Progressing"?"#fbbf24":"#f87171";
                return (
                  <div key={rec.category} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 14px", background:"#0a0b11", borderRadius:"12px", border:"1px solid #161922" }}>
                    <div>
                      <div style={{ color:"#cbd5e1", fontSize:"13px", fontWeight:"600" }}>{rec.category}</div>
                      <div style={{ color:"#3f4860", fontSize:"11.5px", marginTop:"2px" }}>Try {rec.suggestedDifficulty} level</div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ color, fontSize:"15px", fontWeight:"800" }}>{rec.averageScore}%</div>
                      <div style={{ color, fontSize:"10.5px" }}>{rec.status}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : <div style={{ textAlign:"center", padding:"32px 0", color:"#2a3142", fontSize:"13.5px" }}>Complete assessments to get insights</div>}
        </div>
      </div>
    </div>
  );
}