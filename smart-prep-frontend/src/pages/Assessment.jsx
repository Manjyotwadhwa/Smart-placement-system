import { useState, useEffect, useRef } from "react";
import { Clock, ChevronRight, CheckCircle2, XCircle, AlertCircle, BookOpenCheck, Zap, Target, Trophy } from "lucide-react";
import API from "../api/axios";

const CATS = ["DSA","Aptitude","Core CS","Verbal","Coding"];
const DIFFS = [
  { label: "Easy", color: "#34d399" },
  { label: "Medium", color: "#fbbf24" },
  { label: "Hard", color: "#f87171" },
];

const card = { background:"#0f1117", border:"1px solid #1a1d27", borderRadius:"18px" };
const eyebrow = { color:"#3f4860", fontSize:"11px", fontWeight:"700", letterSpacing:"0.08em", textTransform:"uppercase" };

export default function Assessment() {
  const [stage, setStage] = useState("select");
  const [category, setCategory] = useState("DSA");
  const [difficulty, setDifficulty] = useState("Easy");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const timerRef = useRef(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (stage === "quiz") {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); return 0; } return t - 1; });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [stage]);

  const startQuiz = async () => {
    setLoading(true); setError("");
    try {
      const res = await API.get(`/quiz/start?category=${encodeURIComponent(category)}&difficulty=${difficulty}&limit=10`);
      if (!res.data.questions || res.data.questions.length === 0) {
        setError(`No ${difficulty} ${category} questions found. Try a different combination.`);
        return;
      }
      if (res.data.shortfall) {
        setError(`Only ${res.data.totalQuestions} ${difficulty} ${category} questions are available right now (requested 10). Starting with ${res.data.totalQuestions}.`);
      }
      setQuestions(res.data.questions);
      setAnswers([]); setCurrent(0); setSelected(null);
      setTimeLeft(res.data.questions.length * 90);
      setStage("quiz");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load questions. Please try again.");
    } finally { setLoading(false); }
  };
  const handleNext = () => {
    const newAnswers = [...answers, { questionId: questions[current]._id, selectedOption: selected || "" }];
    setAnswers(newAnswers); setSelected(null);
    if (current + 1 < questions.length) { setCurrent(current + 1); }
    else { submitQuiz(newAnswers); }
  };

  const submitQuiz = async (finalAnswers) => {
    clearInterval(timerRef.current); setLoading(true);
    try {
      const timeTaken = questions.length * 90 - timeLeft;
      const res = await API.post("/quiz/submit", { category, timeTaken, answers: finalAnswers });
      setResult(res.data.result); setStage("result");
    } catch { setError("Failed to submit. Please try again."); }
    finally { setLoading(false); }
  };

  const fmt = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
  const progress = ((current)/Math.max(questions.length,1))*100;

  // ───────── SELECT STAGE ─────────
  if (stage === "select") return (
    <div style={{ padding:"40px 44px", maxWidth:"880px" }}>

      {/* Hero */}
      <div style={{
        position:"relative", borderRadius:"24px", padding:"40px",
        background:"linear-gradient(135deg, #14152a 0%, #0f1117 60%)",
        border:"1px solid #1a1d27", marginBottom:"32px", overflow:"hidden"
      }}>
        <div style={{ position:"absolute", top:"-60px", right:"-40px", width:"260px", height:"260px", borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.22), transparent 70%)" }}/>
        <div style={{ position:"relative" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
            <BookOpenCheck size={14} color="#a5b4fc" />
            <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontWeight:"600" }}>Technical Assessment</span>
          </div>
          <h1 style={{ color:"#f8fafc", fontSize:"32px", fontWeight:"800", margin:"0 0 10px", letterSpacing:"-1px", lineHeight:1.15 }}>
            Test your knowledge, track your readiness
          </h1>
          <p style={{ color:"#8a93a8", fontSize:"15px", margin:0, maxWidth:"480px", lineHeight:1.6 }}>
            Choose a category and difficulty level. Each assessment carries 10 questions with a 90-second-per-question timer, mirroring real online assessment conditions.
          </p>
        </div>
      </div>

      {error && (
        <div style={{ background:"#1a0f0f", border:"1px solid #3b1f1f", color:"#f87171", padding:"14px 18px", borderRadius:"14px", marginBottom:"20px", fontSize:"13.5px", display:"flex", alignItems:"center", gap:"10px" }}>
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <div style={{ ...card, padding:"32px" }}>
        <div style={{ marginBottom:"28px" }}>
          <div style={{ ...eyebrow, marginBottom:"14px" }}>Category</div>
          <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
            {CATS.map(c => (
              <button key={c} onClick={()=>setCategory(c)} style={{
                padding:"10px 18px", borderRadius:"10px", cursor:"pointer", fontSize:"13.5px", fontWeight:"600",
                border:"1px solid", borderColor:category===c?"#6366f1":"#1a1d27",
                background:category===c?"linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.12))":"#0a0b11",
                color:category===c?"#c7d2fe":"#5b6478", transition:"all 0.15s"
              }}>{c}</button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom:"32px" }}>
          <div style={{ ...eyebrow, marginBottom:"14px" }}>Difficulty</div>
          <div style={{ display:"flex", gap:"8px" }}>
            {DIFFS.map(d => (
              <button key={d.label} onClick={()=>setDifficulty(d.label)} style={{
                padding:"10px 24px", borderRadius:"10px", cursor:"pointer", fontSize:"13.5px", fontWeight:"600",
                border:"1px solid", borderColor:difficulty===d.label?d.color:"#1a1d27",
                background:difficulty===d.label?`${d.color}18`:"#0a0b11",
                color:difficulty===d.label?d.color:"#5b6478", transition:"all 0.15s"
              }}>{d.label}</button>
            ))}
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"12px", marginBottom:"28px" }}>
          {[
            { icon: Target, label: "Questions", value: "10" },
            { icon: Clock, label: "Time limit", value: "15 min" },
            { icon: Zap, label: "Difficulty", value: difficulty },
          ].map(({icon:Icon, label, value}) => (
            <div key={label} style={{ background:"#0a0b11", border:"1px solid #161922", borderRadius:"14px", padding:"16px" }}>
              <Icon size={16} color="#3f4860" style={{ marginBottom:"10px" }} />
              <div style={{ color:"#f8fafc", fontSize:"16px", fontWeight:"700" }}>{value}</div>
              <div style={{ color:"#3f4860", fontSize:"11.5px", marginTop:"2px" }}>{label}</div>
            </div>
          ))}
        </div>

        <button onClick={startQuiz} disabled={loading} style={{
          width:"100%", padding:"15px", background: loading ? "#1f2430" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color:"#fff", border:"none", borderRadius:"14px", fontSize:"15px", fontWeight:"700",
          cursor:loading?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
          boxShadow: loading ? "none" : "0 8px 24px rgba(99,102,241,0.35)"
        }}>
          {loading ? "Loading questions..." : <>Begin Assessment <ChevronRight size={16}/></>}
        </button>
      </div>
    </div>
  );

  // ───────── QUIZ STAGE ─────────
  if (stage === "quiz") {
    const q = questions[current];
    return (
      <div style={{ padding:"40px 44px", maxWidth:"760px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"24px" }}>
          <div style={{ flex:1, background:"#161922", borderRadius:"99px", height:"6px", marginRight:"24px" }}>
            <div style={{ width:`${progress}%`, height:"100%", background:"linear-gradient(90deg,#6366f1,#8b5cf6)", borderRadius:"99px", transition:"width 0.3s" }}/>
          </div>
          <div style={{
            display:"flex", alignItems:"center", gap:"7px",
            background: timeLeft<60 ? "#1a0f0f" : "#0f1117", border:`1px solid ${timeLeft<60?"#3b1f1f":"#1a1d27"}`,
            padding:"8px 16px", borderRadius:"10px",
            color:timeLeft<60?"#f87171":"#8a93a8", fontSize:"14px", fontWeight:"700", minWidth:"76px"
          }}>
            <Clock size={14} /> {fmt(timeLeft)}
          </div>
        </div>

        <div style={{ color:"#3f4860", fontSize:"13px", marginBottom:"22px", fontWeight:"500" }}>
          Question {current+1} of {questions.length} <span style={{ color:"#1f2430" }}>—</span> {category} / {difficulty}
        </div>
        
        {questions.length < 10 && (
          <div style={{ background:"#1a1506", border:"1px solid #3b2f08", color:"#fbbf24", padding:"10px 16px", borderRadius:"10px", marginBottom:"18px", fontSize:"12.5px" }}>
            This assessment has {questions.length} questions instead of 10 — only {questions.length} {difficulty} {category} questions are currently available.
          </div>
        )}
        <div style={{ ...card, padding:"28px 30px", marginBottom:"16px" }}>
          <p style={{ color:"#f1f5f9", fontSize:"17px", lineHeight:"1.65", margin:0, fontWeight:"500" }}>{q.title}</p>
          {q.description && q.description !== q.title && (
            <p style={{ color:"#5b6478", fontSize:"13.5px", marginTop:"10px", marginBottom:0, lineHeight:"1.6" }}>{q.description}</p>
          )}
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:"8px", marginBottom:"24px" }}>
          {q.options.map((opt, i) => {
            const sel = selected === opt.text;
            return (
              <button key={opt._id || i} onClick={()=>!selected&&setSelected(opt.text)} style={{
                padding:"15px 18px", borderRadius:"12px", cursor:selected?"default":"pointer", textAlign:"left",
                fontSize:"14.5px", lineHeight:"1.5",
                background:sel?"linear-gradient(135deg, rgba(99,102,241,0.16), rgba(139,92,246,0.08))":"#0f1117",
                border:"1px solid", borderColor:sel?"#6366f1":"#1a1d27",
                color:sel?"#c7d2fe":"#8a93a8", fontWeight:sel?"600":"400",
                transition:"all 0.15s", display:"flex", alignItems:"flex-start", gap:"12px"
              }}>
                <span style={{
                  background:sel?"#6366f1":"#161922", color:sel?"#fff":"#3f4860", borderRadius:"6px",
                  width:"24px", height:"24px", display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:"11px", fontWeight:"700", flexShrink:0, marginTop:"1px"
                }}>{String.fromCharCode(65+i)}</span>
                {opt.text}
              </button>
            );
          })}
        </div>

        <button onClick={handleNext} disabled={!selected||loading} style={{
          padding:"13px 26px", background:selected?"linear-gradient(135deg, #6366f1, #8b5cf6)":"#0f1117",
          color:selected?"#fff":"#2a3142", border:"1px solid", borderColor:selected?"transparent":"#1a1d27",
          borderRadius:"12px", fontSize:"14px", fontWeight:"700", cursor:selected?"pointer":"not-allowed",
          display:"flex", alignItems:"center", gap:"8px",
          boxShadow:selected?"0 6px 18px rgba(99,102,241,0.3)":"none"
        }}>
          {loading?"Submitting...":<>{current+1===questions.length?"Submit Assessment":"Next Question"}<ChevronRight size={15}/></>}
        </button>
      </div>
    );
  }

  // ───────── RESULT STAGE ─────────
  if (stage === "result") return (
    <div style={{ padding:"40px 44px", maxWidth:"820px" }}>
      <div style={{
        position:"relative", borderRadius:"24px", padding:"40px",
        background:"linear-gradient(135deg, #14152a 0%, #0f1117 60%)",
        border:"1px solid #1a1d27", marginBottom:"24px", overflow:"hidden"
      }}>
        <div style={{ position:"absolute", top:"-50px", right:"-30px", width:"220px", height:"220px", borderRadius:"50%", background:`radial-gradient(circle, ${result.score>=75?"rgba(52,211,153,0.2)":result.score>=50?"rgba(251,191,36,0.2)":"rgba(248,113,113,0.2)"}, transparent 70%)` }}/>
        <div style={{ position:"relative", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"24px" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"12px" }}>
              <Trophy size={14} color="#a5b4fc" />
              <span style={{ color:"#a5b4fc", fontSize:"12.5px", fontWeight:"600" }}>Assessment Complete</span>
            </div>
            <h1 style={{ color:"#f8fafc", fontSize:"28px", fontWeight:"800", margin:"0 0 6px", letterSpacing:"-0.5px" }}>{category} — {difficulty} Level</h1>
            <p style={{ color:"#8a93a8", fontSize:"14px", margin:0 }}>
              {result.score>=75 ? "Excellent work — you're well prepared in this area." : result.score>=50 ? "Good progress — a bit more practice will help." : "Focus on revising fundamentals before your next attempt."}
            </p>
          </div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:"52px", fontWeight:"900", letterSpacing:"-2px", color:result.score>=75?"#34d399":result.score>=50?"#fbbf24":"#f87171" }}>{result.score}%</div>
          </div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"14px", marginBottom:"20px" }}>
        {[
          { label:"Correct", value:result.correctAnswers, color:"#34d399", icon:CheckCircle2 },
          { label:"Incorrect", value:result.totalQuestions-result.correctAnswers, color:"#f87171", icon:XCircle },
          { label:"Total questions", value:result.totalQuestions, color:"#818cf8", icon:Target },
        ].map(({label,value,color,icon:Icon}) => (
          <div key={label} style={{ ...card, padding:"22px" }}>
            <Icon size={18} color={color} style={{ marginBottom:"12px" }} />
            <div style={{ color:"#f8fafc", fontSize:"26px", fontWeight:"800" }}>{value}</div>
            <div style={{ color:"#3f4860", fontSize:"12.5px", marginTop:"2px" }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ ...card, marginBottom:"20px" }}>
        <button onClick={()=>setShowExplanation(!showExplanation)} style={{ width:"100%", padding:"18px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", background:"transparent", border:"none", cursor:"pointer", color:"#cbd5e1", fontSize:"14px", fontWeight:"600" }}>
          <span>Review answers & explanations</span>
          <ChevronRight size={16} color="#3f4860" style={{ transform:showExplanation?"rotate(90deg)":"none", transition:"transform 0.2s" }} />
        </button>
        {showExplanation && (
          <div style={{ borderTop:"1px solid #161922" }}>
            {result.explanations?.map((exp, i) => (
              <div key={i} style={{ padding:"18px 24px", borderBottom: i < result.explanations.length-1 ? "1px solid #0f1117" : "none" }}>
                <div style={{ display:"flex", alignItems:"flex-start", gap:"12px", marginBottom:"10px" }}>
                  {exp.isCorrect ? <CheckCircle2 size={16} color="#34d399" style={{ marginTop:"2px", flexShrink:0 }}/> : <XCircle size={16} color="#f87171" style={{ marginTop:"2px", flexShrink:0 }}/>}
                  <div style={{ color:"#cbd5e1", fontSize:"14px", lineHeight:"1.55", fontWeight:"500" }}>{exp.title}</div>
                </div>
                {!exp.isCorrect && (
                  <div style={{ marginLeft:"28px", marginBottom:"8px", display:"flex", gap:"16px", fontSize:"12.5px" }}>
                    <span><span style={{ color:"#3f4860" }}>Your answer: </span><span style={{ color:"#f87171" }}>{exp.selectedAnswer || "Not answered"}</span></span>
                    <span><span style={{ color:"#3f4860" }}>Correct: </span><span style={{ color:"#34d399" }}>{exp.correctAnswer}</span></span>
                  </div>
                )}
                <div style={{ marginLeft:"28px", color:"#5b6478", fontSize:"13px", lineHeight:"1.6" }}>{exp.explanation}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display:"flex", gap:"10px" }}>
        <button onClick={()=>setStage("select")} style={{ padding:"12px 22px", background:"linear-gradient(135deg, #6366f1, #8b5cf6)", color:"#fff", border:"none", borderRadius:"12px", fontSize:"13.5px", fontWeight:"700", cursor:"pointer", boxShadow:"0 6px 18px rgba(99,102,241,0.3)" }}>New Assessment</button>
        <button onClick={()=>window.location.href="/dashboard"} style={{ padding:"12px 22px", background:"#0f1117", color:"#8a93a8", border:"1px solid #1a1d27", borderRadius:"12px", fontSize:"13.5px", fontWeight:"700", cursor:"pointer" }}>Back to Dashboard</button>
      </div>
    </div>
  );
}