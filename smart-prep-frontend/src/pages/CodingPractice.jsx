import { useState, useEffect } from "react";
import { Code2, ChevronRight, ChevronDown, ChevronUp, Tag, Clock, Layers } from "lucide-react";
import API from "../api/axios";

const DIFF_COLOR = { Easy:"#34d399", Medium:"#fbbf24", Hard:"#f87171" };
const DIFF_BG = { Easy:"#0a1a12", Medium:"#1a1506", Hard:"#1a0f0f" };
const DIFF_BORDER = { Easy:"#0f3b25", Medium:"#3b2f08", Hard:"#3b1f1f" };

const card = { background:"#0f1117", border:"1px solid #1a1d27", borderRadius:"18px" };
const eyebrow = { color:"#3f4860", fontSize:"11px", fontWeight:"700", letterSpacing:"0.08em", textTransform:"uppercase" };

export default function CodingPractice() {
  const [problems, setProblems] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [filters, setFilters] = useState({ difficulty: "All", topic: "All" });
  const [showHints, setShowHints] = useState(false);
  const [showApproach, setShowApproach] = useState(false);
  const [stats, setStats] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [probRes, topicRes] = await Promise.all([
          API.get("/coding"),
          API.get("/coding/topics"),
        ]);
        setProblems(probRes.data.problems || []);
        setFiltered(probRes.data.problems || []);
        setStats(probRes.data.stats || {});
        setTopics(topicRes.data.topics || []);
      } catch(e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let result = [...problems];
    if (filters.difficulty !== "All") result = result.filter(p => p.difficulty === filters.difficulty);
    if (filters.topic !== "All") result = result.filter(p => p.topic === filters.topic);
    setFiltered(result);
    setSelectedProblem(null);
  }, [filters, problems]);

  const openProblem = async (problem) => {
    try {
      const res = await API.get(`/coding/${problem._id}`);
      setSelectedProblem(res.data.problem);
      setShowHints(false);
      setShowApproach(false);
    } catch(e) { console.error(e); }
  };

  if (loading) return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ color:"#3f4860", fontSize:"14px" }}>Loading problems...</div>
    </div>
  );

  return (
    <div style={{ padding:"40px 44px", maxWidth:"1200px" }}>

      {/* Hero */}
      <div style={{
        position:"relative", borderRadius:"24px", padding:"40px",
        background:"linear-gradient(135deg, #14152a 0%, #0f1117 60%)",
        border:"1px solid #1a1d27", marginBottom:"28px", overflow:"hidden"
      }}>
        <div style={{ position:"absolute", top:"-60px", right:"-40px", width:"260px", height:"260px", borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.22), transparent 70%)" }}/>
        <div style={{ position:"relative", display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:"24px" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
              <Code2 size={14} color="#a5b4fc" />
              <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontWeight:"600" }}>Coding Practice</span>
            </div>
            <h1 style={{ color:"#f8fafc", fontSize:"32px", fontWeight:"800", margin:"0 0 10px", letterSpacing:"-1px", lineHeight:1.15 }}>
              Practice problem-solving concepts
            </h1>
            <p style={{ color:"#8a93a8", fontSize:"15px", margin:0, maxWidth:"480px", lineHeight:1.6 }}>
              Curated problems with detailed approaches, complexity analysis, and hints — designed for placement interview preparation.
            </p>
          </div>
          <div style={{ display:"flex", gap:"16px", flexShrink:0 }}>
            {[{ label:"Easy", val:stats.easy||0, c:"#34d399" }, { label:"Medium", val:stats.medium||0, c:"#fbbf24" }, { label:"Hard", val:stats.hard||0, c:"#f87171" }].map(s => (
              <div key={s.label} style={{ textAlign:"center" }}>
                <div style={{ color:s.c, fontSize:"24px", fontWeight:"800" }}>{s.val}</div>
                <div style={{ color:"#3f4860", fontSize:"11px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns: selectedProblem ? "340px 1fr" : "1fr", gap:"20px" }}>

        {/* Problem List */}
        <div>
          {/* Filters */}
          <div style={{ ...card, padding:"16px 20px", marginBottom:"14px", display:"flex", gap:"10px", flexWrap:"wrap" }}>
            <div>
              <div style={{ ...eyebrow, marginBottom:"6px" }}>Difficulty</div>
              <div style={{ display:"flex", gap:"5px" }}>
                {["All","Easy","Medium","Hard"].map(d => (
                  <button key={d} onClick={()=>setFilters(f=>({...f,difficulty:d}))} style={{
                    padding:"4px 10px", borderRadius:"7px", fontSize:"12px", fontWeight:"600", cursor:"pointer",
                    border:"1px solid", borderColor:filters.difficulty===d?(DIFF_COLOR[d]||"#6366f1"):"#1a1d27",
                    background:filters.difficulty===d?(DIFF_BG[d]||"#14152a"):"transparent",
                    color:filters.difficulty===d?(DIFF_COLOR[d]||"#818cf8"):"#5b6478",
                  }}>{d}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ ...eyebrow, marginBottom:"6px" }}>Topic</div>
              <select value={filters.topic} onChange={e=>setFilters(f=>({...f,topic:e.target.value}))} style={{ background:"#0a0b11", border:"1px solid #1a1d27", color:"#8a93a8", borderRadius:"7px", padding:"4px 10px", fontSize:"12px", cursor:"pointer" }}>
                <option value="All">All Topics</option>
                {topics.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {/* Problem List */}
          <div style={{ ...card, overflow:"hidden" }}>
            <div style={{ padding:"14px 20px", borderBottom:"1px solid #161922", display:"flex", justifyContent:"space-between" }}>
              <span style={eyebrow}>Problems</span>
              <span style={{ color:"#3f4860", fontSize:"12px" }}>{filtered.length} shown</span>
            </div>
            {filtered.length === 0 ? (
              <div style={{ padding:"40px", textAlign:"center", color:"#2a3142", fontSize:"13.5px" }}>No problems match the selected filters.</div>
            ) : (
              filtered.map((p, i) => (
                <div key={p._id} onClick={()=>openProblem(p)} style={{
                  padding:"14px 20px", borderBottom: i<filtered.length-1?"1px solid #0f1117":"none",
                  cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center",
                  background: selectedProblem?._id===p._id ? "#14152a" : "transparent",
                  transition:"background 0.15s"
                }}
                  onMouseEnter={e=>e.currentTarget.style.background="#14152a"}
                  onMouseLeave={e=>e.currentTarget.style.background=selectedProblem?._id===p._id?"#14152a":"transparent"}
                >
                  <div style={{ flex:1, marginRight:"12px" }}>
                    <div style={{ color:"#e2e8f0", fontSize:"13.5px", fontWeight:"500", marginBottom:"4px" }}>{p.title}</div>
                    <div style={{ display:"flex", gap:"6px", flexWrap:"wrap" }}>
                      <span style={{ color:"#3f4860", fontSize:"11px" }}>{p.topic}</span>
                      {p.companies?.slice(0,2).map(c => (
                        <span key={c} style={{ background:"#14152a", color:"#818cf8", fontSize:"10px", padding:"1px 6px", borderRadius:"4px" }}>{c}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                    <span style={{ background:DIFF_BG[p.difficulty], color:DIFF_COLOR[p.difficulty], fontSize:"10.5px", padding:"2px 8px", borderRadius:"5px", fontWeight:"700", border:`1px solid ${DIFF_BORDER[p.difficulty]}`, whiteSpace:"nowrap" }}>{p.difficulty}</span>
                    <ChevronRight size={13} color="#3f4860" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Problem Detail Panel */}
        {selectedProblem && (
          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>

            {/* Header */}
            <div style={{ ...card, padding:"24px 28px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"14px" }}>
                <div style={{ flex:1, marginRight:"16px" }}>
                  <h2 style={{ color:"#f8fafc", fontSize:"20px", fontWeight:"800", margin:"0 0 8px", letterSpacing:"-0.3px" }}>{selectedProblem.title}</h2>
                  <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
                    <span style={{ background:DIFF_BG[selectedProblem.difficulty], color:DIFF_COLOR[selectedProblem.difficulty], fontSize:"11px", padding:"3px 10px", borderRadius:"6px", fontWeight:"700", border:`1px solid ${DIFF_BORDER[selectedProblem.difficulty]}` }}>{selectedProblem.difficulty}</span>
                    <span style={{ display:"flex", alignItems:"center", gap:"4px", background:"#14152a", color:"#818cf8", fontSize:"11px", padding:"3px 10px", borderRadius:"6px" }}>
                      <Layers size={10} />{selectedProblem.topic}
                    </span>
                  </div>
                </div>
                <button onClick={()=>setSelectedProblem(null)} style={{ background:"transparent", border:"none", color:"#5b6478", cursor:"pointer", fontSize:"18px", lineHeight:1, padding:"4px" }}>✕</button>
              </div>
              {selectedProblem.companies?.length > 0 && (
                <div style={{ display:"flex", alignItems:"center", gap:"6px", flexWrap:"wrap" }}>
                  <Tag size={11} color="#3f4860" />
                  {selectedProblem.companies.map(c => (
                    <span key={c} style={{ background:"#0a0b11", color:"#8a93a8", fontSize:"11px", padding:"2px 8px", borderRadius:"5px", border:"1px solid #161922" }}>{c}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Problem Statement */}
            <div style={{ ...card, padding:"24px 28px" }}>
              <div style={{ ...eyebrow, marginBottom:"14px" }}>Problem Statement</div>
              <p style={{ color:"#cbd5e1", fontSize:"14px", lineHeight:"1.75", margin:"0 0 16px", whiteSpace:"pre-line" }}>{selectedProblem.problemStatement}</p>

              {selectedProblem.constraints?.length > 0 && (
                <div style={{ background:"#0a0b11", border:"1px solid #161922", borderRadius:"12px", padding:"14px 16px", marginBottom:"16px" }}>
                  <div style={{ ...eyebrow, marginBottom:"8px" }}>Constraints</div>
                  {selectedProblem.constraints.map((c,i) => (
                    <div key={i} style={{ color:"#5b6478", fontSize:"13px", fontFamily:"monospace", marginBottom:"3px" }}>• {c}</div>
                  ))}
                </div>
              )}

              {selectedProblem.examples?.map((ex, i) => (
                <div key={i} style={{ background:"#0a0b11", border:"1px solid #161922", borderRadius:"12px", padding:"14px 16px", marginBottom:"10px" }}>
                  <div style={{ color:"#3f4860", fontSize:"10.5px", fontWeight:"700", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:"10px" }}>Example {i+1}</div>
                  <div style={{ marginBottom:"6px" }}>
                    <span style={{ color:"#5b6478", fontSize:"12px" }}>Input: </span>
                    <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontFamily:"monospace" }}>{ex.input}</span>
                  </div>
                  <div style={{ marginBottom: ex.explanation ? "6px" : 0 }}>
                    <span style={{ color:"#5b6478", fontSize:"12px" }}>Output: </span>
                    <span style={{ color:"#34d399", fontSize:"12.5px", fontFamily:"monospace" }}>{ex.output}</span>
                  </div>
                  {ex.explanation && <div style={{ color:"#8a93a8", fontSize:"12px", marginTop:"6px", lineHeight:"1.5" }}>Explanation: {ex.explanation}</div>}
                </div>
              ))}
            </div>

            {/* Complexity */}
            {(selectedProblem.timeComplexity || selectedProblem.spaceComplexity) && (
              <div style={{ ...card, padding:"18px 24px", display:"flex", gap:"24px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                  <Clock size={14} color="#3f4860" />
                  <div>
                    <div style={{ ...eyebrow, marginBottom:"2px" }}>Time</div>
                    <div style={{ color:"#818cf8", fontSize:"13.5px", fontWeight:"700", fontFamily:"monospace" }}>{selectedProblem.timeComplexity}</div>
                  </div>
                </div>
                <div style={{ width:"1px", background:"#1a1d27" }} />
                <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                  <Layers size={14} color="#3f4860" />
                  <div>
                    <div style={{ ...eyebrow, marginBottom:"2px" }}>Space</div>
                    <div style={{ color:"#818cf8", fontSize:"13.5px", fontWeight:"700", fontFamily:"monospace" }}>{selectedProblem.spaceComplexity}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Hints — collapsible */}
            {selectedProblem.hints?.length > 0 && (
              <div style={card}>
                <button onClick={()=>setShowHints(h=>!h)} style={{ width:"100%", padding:"16px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", background:"transparent", border:"none", cursor:"pointer", color:"#fbbf24", fontSize:"13.5px", fontWeight:"600" }}>
                  <span>Hints ({selectedProblem.hints.length})</span>
                  {showHints ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {showHints && (
                  <div style={{ padding:"0 24px 18px" }}>
                    {selectedProblem.hints.map((h,i) => (
                      <div key={i} style={{ color:"#8a93a8", fontSize:"13px", padding:"8px 12px", background:"#0a0b11", borderRadius:"8px", marginBottom:"6px", border:"1px solid #161922" }}>
                        Hint {i+1}: {h}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Expected Approach — collapsible */}
            <div style={card}>
              <button onClick={()=>setShowApproach(a=>!a)} style={{ width:"100%", padding:"16px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", background:"transparent", border:"none", cursor:"pointer", color:"#a5b4fc", fontSize:"13.5px", fontWeight:"600" }}>
                <span>Expected Approach</span>
                {showApproach ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {showApproach && (
                <div style={{ padding:"0 24px 20px" }}>
                  <p style={{ color:"#8a93a8", fontSize:"13.5px", lineHeight:"1.75", margin:0 }}>{selectedProblem.expectedApproach}</p>
                  {selectedProblem.similarProblems?.length > 0 && (
                    <div style={{ marginTop:"16px" }}>
                      <div style={{ ...eyebrow, marginBottom:"8px" }}>Similar Problems</div>
                      <div style={{ display:"flex", gap:"6px", flexWrap:"wrap" }}>
                        {selectedProblem.similarProblems.map(p => (
                          <span key={p} style={{ background:"#14152a", color:"#818cf8", fontSize:"11.5px", padding:"3px 10px", borderRadius:"6px", border:"1px solid #2a2d5a" }}>{p}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}