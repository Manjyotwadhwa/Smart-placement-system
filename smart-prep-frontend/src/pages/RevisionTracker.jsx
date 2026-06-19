import { useState, useEffect } from "react";
import { Check, Clock, Circle, ListChecks, Layers } from "lucide-react";
import API from "../api/axios";

const STATUS_CFG = {
  pending: { label:"Pending", icon:Circle, color:"#5b6478", bg:"#0a0b11", border:"#161922", next:"in-progress" },
  "in-progress": { label:"In Progress", icon:Clock, color:"#fbbf24", bg:"#1a1506", border:"#3b2f08", next:"completed" },
  completed: { label:"Completed", icon:Check, color:"#34d399", bg:"#0a1a12", border:"#0f3b25", next:"pending" },
};

const GROUPS = {
  "Foundations": ["Arrays","Strings","Hashing"],
  "Linear Data Structures": ["Linked List","Stack","Queue"],
  "Search & Sort": ["Binary Search","Sorting"],
  "Algorithmic Techniques": ["Recursion","Backtracking","Greedy"],
  "Non-linear Structures": ["Trees","Binary Search Tree","Graphs"],
  "Optimization": ["Dynamic Programming"],
};

const card = { background:"#0f1117", border:"1px solid #1a1d27", borderRadius:"18px" };
const eyebrow = { color:"#3f4860", fontSize:"11px", fontWeight:"700", letterSpacing:"0.08em", textTransform:"uppercase" };

export default function RevisionTracker() {
  const [topics, setTopics] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState("");

  useEffect(() => { fetchProgress(); }, []);

  const fetchProgress = async () => {
    try {
      const res = await API.get("/dsa");
      setTopics(res.data.topics);
      setStats({ completed:res.data.completed, inProgress:res.data.inProgress, pending:res.data.pending, total:res.data.totalTopics, percentage:res.data.completionPercentage });
    } catch(e) { console.error(e); } finally { setLoading(false); }
  };

  const cycleStatus = async (topic, curr) => {
    const next = STATUS_CFG[curr].next;
    setUpdating(topic);
    try {
      await API.put("/dsa/update", { topic, status: next });
      setTopics(prev => prev.map(t => t.topic===topic ? {...t,status:next} : t));
      setStats(prev => {
        const s = {...prev};
        if(s[curr] !== undefined) s[curr] = Math.max(0,s[curr]-1);
        s[next] = (s[next]||0)+1;
        s.percentage = `${((s.completed/s.total)*100).toFixed(1)}%`;
        return s;
      });
    } catch(e) { console.error(e); } finally { setUpdating(""); }
  };

  const getStatus = name => topics.find(t=>t.topic===name)?.status || "pending";

  if (loading) return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ color:"#3f4860", fontSize:"14px" }}>Loading revision tracker...</div>
    </div>
  );

  const completedPct = Math.round((stats.completed/stats.total)*100)||0;

  return (
    <div style={{ padding:"40px 44px", maxWidth:"1100px" }}>

      {/* Hero */}
      <div style={{
        position:"relative", borderRadius:"24px", padding:"40px",
        background:"linear-gradient(135deg, #14152a 0%, #0f1117 60%)",
        border:"1px solid #1a1d27", marginBottom:"32px", overflow:"hidden"
      }}>
        <div style={{ position:"absolute", top:"-60px", right:"-40px", width:"260px", height:"260px", borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.22), transparent 70%)" }}/>
        <div style={{ position:"relative", display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:"24px" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
              <ListChecks size={14} color="#a5b4fc" />
              <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontWeight:"600" }}>Revision Tracker</span>
            </div>
            <h1 style={{ color:"#f8fafc", fontSize:"32px", fontWeight:"800", margin:"0 0 10px", letterSpacing:"-1px", lineHeight:1.15 }}>
              Master every core CS topic
            </h1>
            <p style={{ color:"#8a93a8", fontSize:"15px", margin:0, maxWidth:"460px", lineHeight:1.6 }}>
              Click any topic to cycle through Pending, In Progress, and Completed. Track your revision across 15 core technical topics.
            </p>
          </div>
          <div style={{ textAlign:"center", flexShrink:0 }}>
            <div style={{ fontSize:"44px", fontWeight:"900", letterSpacing:"-2px", color:"#818cf8" }}>{completedPct}%</div>
            <div style={{ color:"#3f4860", fontSize:"12px", marginTop:"2px" }}>Overall complete</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"16px", marginBottom:"24px" }}>
        {[
          { label:"Completed", val:stats.completed, c:"#34d399", icon:Check },
          { label:"In Progress", val:stats.inProgress, c:"#fbbf24", icon:Clock },
          { label:"Pending", val:stats.pending, c:"#5b6478", icon:Circle },
          { label:"Total Topics", val:stats.total, c:"#818cf8", icon:Layers },
        ].map(s=>{
          const Icon = s.icon;
          return (
            <div key={s.label} style={{ ...card, padding:"22px" }}>
              <Icon size={17} color={s.c} style={{ marginBottom:"12px" }} strokeWidth={2} />
              <div style={{ color:"#f8fafc", fontSize:"26px", fontWeight:"800" }}>{s.val}</div>
              <div style={{ color:"#3f4860", fontSize:"12px", marginTop:"3px" }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div style={{ ...card, padding:"24px 28px", marginBottom:"32px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"12px" }}>
          <span style={eyebrow}>Overall Progress</span>
          <span style={{ color:"#f8fafc", fontSize:"13px", fontWeight:"700" }}>{stats.completed} of {stats.total} topics complete</span>
        </div>
        <div style={{ background:"#161922", borderRadius:"99px", height:"10px" }}>
          <div style={{ width:`${completedPct}%`, height:"100%", background:"linear-gradient(90deg,#6366f1,#8b5cf6)", borderRadius:"99px", transition:"width 0.6s ease" }}/>
        </div>
      </div>

      {/* Groups */}
      {Object.entries(GROUPS).map(([group, groupTopics]) => (
        <div key={group} style={{ marginBottom:"28px" }}>
          <div style={{ ...eyebrow, marginBottom:"12px", paddingLeft:"2px" }}>{group}</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:"10px" }}>
            {groupTopics.map(topic => {
              const status = getStatus(topic);
              const cfg = STATUS_CFG[status];
              const Icon = cfg.icon;
              return (
                <button
                  key={topic}
                  onClick={()=>cycleStatus(topic,status)}
                  disabled={updating===topic}
                  title={`Click to mark as ${cfg.next.replace("-"," ")}`}
                  style={{
                    padding:"16px 18px", borderRadius:"14px", border:`1px solid ${cfg.border}`,
                    background:cfg.bg, cursor:"pointer", textAlign:"left", display:"flex",
                    alignItems:"center", gap:"12px", transition:"all 0.18s",
                    opacity:updating===topic?0.6:1,
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <div style={{ width:"34px", height:"34px", borderRadius:"10px", background:`${cfg.color}1a`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Icon size={15} color={cfg.color} strokeWidth={2.2} />
                  </div>
                  <div>
                    <div style={{ color:"#e2e8f0", fontSize:"13.5px", fontWeight:"600" }}>{topic}</div>
                    <div style={{ color:cfg.color, fontSize:"11px", marginTop:"2px", fontWeight:"500" }}>{updating===topic?"Saving...":cfg.label}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}