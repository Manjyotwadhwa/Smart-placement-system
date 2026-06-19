import { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Building2, Layers3, ListOrdered } from "lucide-react";
import API from "../api/axios";

const COMPANIES = [
  { name:"Amazon", domain:"Product-Based", color:"#fbbf24", rounds:["Online Assessment (2 DSA)","Technical Round 1 (DSA)","Technical Round 2 (LLD)","Bar Raiser","HR"], topics:["Arrays & Strings","Trees & Graphs","Dynamic Programming","System Design","Leadership Principles"], difficulty:"High" },
  { name:"Microsoft", domain:"Product-Based", color:"#818cf8", rounds:["Coding Assessment","Technical Interview x2","Hiring Manager Round"], topics:["DSA (Medium-Hard)","OS & DBMS Fundamentals","OOP & Design Patterns","Problem Solving Approach"], difficulty:"High" },
  { name:"Google", domain:"Product-Based", color:"#34d399", rounds:["Online Assessment","Phone Screen","Technical Onsite x3","Team Match"], topics:["Advanced Algorithms","System Design","CS Theory","Analytical Thinking"], difficulty:"Very High" },
  { name:"TCS", domain:"Service-Based", color:"#a78bfa", rounds:["NQT (National Qualifier)","Technical Interview","HR Interview"], topics:["Aptitude & Reasoning","Basic DSA","OOP Concepts","DBMS & SQL","Project Discussion"], difficulty:"Medium" },
  { name:"Infosys", domain:"Service-Based", color:"#22d3ee", rounds:["Online Test (Aptitude+Verbal+Coding)","Technical Interview","HR Interview"], topics:["Verbal Ability","Logical Reasoning","Basic Programming","DBMS","Project Explanation"], difficulty:"Medium" },
  { name:"Wipro", domain:"Service-Based", color:"#34d399", rounds:["Online Assessment","Technical Interview","HR Interview"], topics:["Aptitude (Quant)","Basic Programming","OOP Concepts","OS Basics"], difficulty:"Low-Medium" },
  { name:"Cognizant", domain:"Service-Based", color:"#f87171", rounds:["AMCAT Test","Technical Interview","Manager Round","HR Interview"], topics:["Verbal Ability","Quantitative Aptitude","OOP","DBMS Basics"], difficulty:"Medium" },
];

const DIFF_COLOR = { High:"#fbbf24", "Very High":"#f87171", Medium:"#818cf8", "Low-Medium":"#34d399" };
const TYPE_COLORS = { DSA:"#818cf8", OOP:"#a78bfa", OS:"#fbbf24", DBMS:"#34d399", HR:"#f472b6", "System Design":"#22d3ee", Aptitude:"#f87171", Project:"#94a3b8" };
const card = { background:"#0f1117", border:"1px solid #1a1d27", borderRadius:"18px" };
const eyebrow = { color:"#3f4860", fontSize:"11px", fontWeight:"700", letterSpacing:"0.08em", textTransform:"uppercase" };

export default function CompanyPrep() {
  const [selected, setSelected] = useState("TCS");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [interviewData, setInterviewData] = useState(null);
  const [genLoading, setGenLoading] = useState(false);

  useEffect(() => {
    fetchQuestions(selected);
    setInterviewData(null);
    setExpanded(null);
  }, [selected]);

  const fetchQuestions = async (company) => {
    setLoading(true);
    try {
      const res = await API.get(`/questions?company=${encodeURIComponent(company)}&limit=20`);
      setQuestions(res.data.questions || []);
    } catch(e) { console.error(e); setQuestions([]); } finally { setLoading(false); }
  };

  const generateInterview = async () => {
    setGenLoading(true);
    try {
      const res = await API.post("/ai/mock-interview", { company: selected, role: "Software Engineer" });
      setInterviewData(res.data.interview);
    } catch(e) { console.error(e); } finally { setGenLoading(false); }
  };

  const company = COMPANIES.find(c=>c.name===selected);

  return (
    <div style={{ padding:"40px 44px", maxWidth:"1180px" }}>

      {/* Hero */}
      <div style={{
        position:"relative", borderRadius:"24px", padding:"40px",
        background:"linear-gradient(135deg, #14152a 0%, #0f1117 60%)",
        border:"1px solid #1a1d27", marginBottom:"28px", overflow:"hidden"
      }}>
        <div style={{ position:"absolute", top:"-60px", right:"-40px", width:"260px", height:"260px", borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.22), transparent 70%)" }}/>
        <div style={{ position:"relative" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
            <Building2 size={14} color="#a5b4fc" />
            <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontWeight:"600" }}>Company Preparation</span>
          </div>
          <h1 style={{ color:"#f8fafc", fontSize:"32px", fontWeight:"800", margin:"0 0 10px", letterSpacing:"-1px", lineHeight:1.15 }}>
            Prepare for your target company
          </h1>
          <p style={{ color:"#8a93a8", fontSize:"15px", margin:0, maxWidth:"500px", lineHeight:1.6 }}>
            Interview rounds, key topics, and curated practice questions for 7 top recruiters across product and service-based companies.
          </p>
        </div>
      </div>

      {/* Company Tabs */}
      <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginBottom:"24px" }}>
        {COMPANIES.map(c => (
          <button key={c.name} onClick={()=>setSelected(c.name)} style={{
            padding:"10px 18px", borderRadius:"10px", cursor:"pointer", fontSize:"13.5px", fontWeight:"600",
            border:"1px solid", borderColor:selected===c.name?c.color:"#1a1d27",
            background:selected===c.name?`${c.color}15`:"#0f1117",
            color:selected===c.name?c.color:"#5b6478", transition:"all 0.15s"
          }}>{c.name}</button>
        ))}
      </div>

      {company && (
        <div style={{ display:"grid", gridTemplateColumns:"340px 1fr", gap:"20px", alignItems:"start" }}>

          {/* Left Panel */}
          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            <div style={{ ...card, padding:"24px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"18px" }}>
                <div>
                  <h2 style={{ color:"#f8fafc", margin:"0 0 4px", fontSize:"19px", fontWeight:"800", letterSpacing:"-0.3px" }}>{company.name}</h2>
                  <div style={{ color:"#3f4860", fontSize:"12px" }}>{company.domain}</div>
                </div>
                <span style={{ background:`${DIFF_COLOR[company.difficulty]}18`, color:DIFF_COLOR[company.difficulty], fontSize:"11px", padding:"4px 10px", borderRadius:"7px", fontWeight:"700", border:`1px solid ${DIFF_COLOR[company.difficulty]}33` }}>{company.difficulty}</span>
              </div>

              <div style={{ marginBottom:"20px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"12px" }}>
                  <ListOrdered size={13} color="#3f4860" />
                  <span style={eyebrow}>Interview Rounds</span>
                </div>
                {company.rounds.map((r,i) => (
                  <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:"10px", marginBottom:"9px" }}>
                    <span style={{ background:"#161922", color:"#5b6478", borderRadius:"6px", width:"22px", height:"22px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"10px", fontWeight:"700", flexShrink:0, marginTop:"1px" }}>{i+1}</span>
                    <span style={{ color:"#8a93a8", fontSize:"13px", lineHeight:"1.5" }}>{r}</span>
                  </div>
                ))}
              </div>

              <div>
                <div style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"12px" }}>
                  <Layers3 size={13} color="#3f4860" />
                  <span style={eyebrow}>Key Topics</span>
                </div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
                  {company.topics.map(t=>(
                    <span key={t} style={{ background:"#161922", color:"#8a93a8", fontSize:"11.5px", padding:"5px 10px", borderRadius:"7px", border:"1px solid #1f2430" }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <button onClick={generateInterview} disabled={genLoading} style={{
              padding:"13px 18px", background:"linear-gradient(135deg, #6366f1, #8b5cf6)", color:"#fff",
              border:"none", borderRadius:"14px", fontSize:"13.5px", fontWeight:"700", cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
              boxShadow:"0 6px 18px rgba(99,102,241,0.3)"
            }}>
              {genLoading ? "Loading questions..." : `Load ${company.name} Interview Q&A`}
              <ExternalLink size={13} />
            </button>
          </div>

          {/* Right Panel */}
          <div>
            {interviewData && (
              <div style={{ ...card, marginBottom:"16px" }}>
                <div style={{ padding:"20px 24px", borderBottom:"1px solid #161922" }}>
                  <span style={eyebrow}>{company.name} Interview Questions</span>
                </div>
                {interviewData.questions?.map((q,i) => (
                  <div key={i} style={{ borderBottom: i<interviewData.questions.length-1?"1px solid #0f1117":"none" }}>
                    <button onClick={()=>setExpanded(expanded===i?null:i)} style={{ width:"100%", padding:"16px 24px", display:"flex", justifyContent:"space-between", alignItems:"flex-start", background:"transparent", border:"none", cursor:"pointer", textAlign:"left", gap:"12px" }}>
                      <div style={{ flex:1 }}>
                        <span style={{ background:`${TYPE_COLORS[q.type]}1a`, color:TYPE_COLORS[q.type]||"#5b6478", fontSize:"10px", fontWeight:"700", padding:"3px 8px", borderRadius:"5px", marginBottom:"8px", display:"inline-block", textTransform:"uppercase", letterSpacing:"0.06em" }}>{q.type}</span>
                        <div style={{ color:"#cbd5e1", fontSize:"13.5px", lineHeight:"1.55" }}>{q.question}</div>
                      </div>
                      {expanded===i ? <ChevronUp size={15} color="#3f4860" /> : <ChevronDown size={15} color="#3f4860" />}
                    </button>
                    {expanded===i && (
                      <div style={{ padding:"0 24px 16px 24px" }}>
                        <div style={{ background:"#0a0b11", border:"1px solid #161922", borderRadius:"10px", padding:"14px 16px" }}>
                          <div style={{ color:"#3f4860", fontSize:"10.5px", fontWeight:"700", marginBottom:"6px", textTransform:"uppercase", letterSpacing:"0.06em" }}>Approach</div>
                          <div style={{ color:"#8a93a8", fontSize:"13px", lineHeight:"1.65" }}>{q.tip}</div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {interviewData.tips && (
                  <div style={{ padding:"18px 24px", borderTop:"1px solid #161922" }}>
                    <div style={{ ...eyebrow, marginBottom:"10px" }}>Preparation Tips</div>
                    {interviewData.tips.map((tip,i) => (
                      <div key={i} style={{ color:"#5b6478", fontSize:"12.5px", marginBottom:"6px", paddingLeft:"14px", borderLeft:"2px solid #1f2430", lineHeight:"1.5" }}>{tip}</div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div style={card}>
              <div style={{ padding:"20px 24px", borderBottom:"1px solid #161922", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={eyebrow}>Practice Questions — {company.name}</span>
                <span style={{ color:"#3f4860", fontSize:"12px" }}>{questions.length} found</span>
              </div>
              {loading ? (
                <div style={{ padding:"32px 24px", textAlign:"center", color:"#3f4860", fontSize:"13.5px" }}>Loading...</div>
              ) : questions.length === 0 ? (
                <div style={{ padding:"32px 24px", textAlign:"center", color:"#2a3142", fontSize:"13.5px" }}>No questions tagged for {company.name} yet.</div>
              ) : (
                questions.slice(0,10).map((q,i) => (
                  <div key={q._id} style={{ padding:"14px 24px", borderBottom:i<questions.length-1&&i<9?"1px solid #0f1117":"none", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div style={{ flex:1, marginRight:"16px" }}>
                      <div style={{ color:"#8a93a8", fontSize:"13px", lineHeight:"1.4" }}>{q.title}</div>
                      <div style={{ color:"#2a3142", fontSize:"11px", marginTop:"4px" }}>{q.category}</div>
                    </div>
                    <span style={{
                      background:q.difficulty==="Easy"?"#0a1a12":q.difficulty==="Medium"?"#1a1506":"#1a0f0f",
                      color:q.difficulty==="Easy"?"#34d399":q.difficulty==="Medium"?"#fbbf24":"#f87171",
                      fontSize:"10.5px", padding:"3px 10px", borderRadius:"6px", fontWeight:"700", whiteSpace:"nowrap"
                    }}>{q.difficulty}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}