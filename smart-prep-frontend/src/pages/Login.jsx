import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import { AlertCircle, GraduationCap, BookOpenCheck, TrendingUp, Building2 } from "lucide-react";

const inp = {
  width: "100%", padding: "12px 14px",
  background: "#0a0b11", border: "1px solid #1a1d27",
  borderRadius: "10px", color: "#f1f5f9", fontSize: "14px",
  outline: "none", boxSizing: "border-box", transition: "border-color 0.15s",
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data.user, res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#08090d", display: "flex" }}>

      {/* Left — Brand panel */}
      <div style={{
        flex: "1", display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "60px", position: "relative", overflow: "hidden",
        background: "linear-gradient(135deg, #14152a 0%, #0a0b11 70%)",
        borderRight: "1px solid #161922",
      }}>
        <div style={{ position:"absolute", top:"-100px", left:"-100px", width:"400px", height:"400px", borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)" }}/>
        <div style={{ position:"absolute", bottom:"-80px", right:"-60px", width:"300px", height:"300px", borderRadius:"50%", background:"radial-gradient(circle, rgba(139,92,246,0.18), transparent 70%)" }}/>

        <div style={{ position: "relative", maxWidth: "440px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "40px" }}>
            <div style={{
              width: "38px", height: "38px", borderRadius: "11px",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 6px 18px rgba(99,102,241,0.4)"
            }}>
              <GraduationCap size={20} color="#fff" strokeWidth={2.2} />
            </div>
            <div style={{ fontSize: "19px", fontWeight: "800", color: "#f8fafc", letterSpacing: "-0.4px" }}>SmartPrep</div>
          </div>

          <h1 style={{ color: "#f8fafc", fontSize: "38px", fontWeight: "800", lineHeight: 1.15, letterSpacing: "-1.2px", margin: "0 0 16px" }}>
            Structured placement preparation, made measurable.
          </h1>
          <p style={{ color: "#8a93a8", fontSize: "15.5px", lineHeight: 1.6, margin: "0 0 40px" }}>
            Track assessments, revise core CS topics, and prepare company-wise — all in one place.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              { icon: BookOpenCheck, text: "Timed technical assessments across 5 categories" },
              { icon: TrendingUp, text: "Rule-based recommendations from real performance data" },
              { icon: Building2, text: "Company-specific interview question banks" },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#161922", border: "1px solid #1f2430", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={15} color="#818cf8" />
                </div>
                <span style={{ color: "#8a93a8", fontSize: "13.5px" }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — Form panel */}
      <div style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        <div style={{ width: "100%", maxWidth: "380px" }}>
          <div style={{ marginBottom: "36px" }}>
            <h2 style={{ fontSize: "26px", fontWeight: "800", color: "#f8fafc", margin: "0 0 8px", letterSpacing: "-0.6px" }}>Sign in to your account</h2>
            <p style={{ color: "#5b6478", fontSize: "13.5px", margin: 0 }}>Continue your placement preparation journey</p>
          </div>

          {error && (
            <div style={{ background: "#1a0f0f", border: "1px solid #3b1f1f", color: "#f87171", padding: "12px 14px", borderRadius: "10px", marginBottom: "20px", fontSize: "13.5px", display: "flex", alignItems: "center", gap: "9px" }}>
              <AlertCircle size={15} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ color: "#5b6478", fontSize: "12.5px", fontWeight: "600", display: "block", marginBottom: "7px" }}>Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required style={inp}
                onFocus={e => e.target.style.borderColor = "#6366f1"} onBlur={e => e.target.style.borderColor = "#1a1d27"} />
            </div>
            <div style={{ marginBottom: "24px" }}>
              <label style={{ color: "#5b6478", fontSize: "12.5px", fontWeight: "600", display: "block", marginBottom: "7px" }}>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required style={inp}
                onFocus={e => e.target.style.borderColor = "#6366f1"} onBlur={e => e.target.style.borderColor = "#1a1d27"} />
            </div>
            <button type="submit" disabled={loading} style={{
              width: "100%", padding: "13px", background: loading ? "#1f2430" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff", border: "none", borderRadius: "12px", fontSize: "14.5px", fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer", boxShadow: loading ? "none" : "0 8px 22px rgba(99,102,241,0.32)",
              transition: "all 0.15s"
            }}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p style={{ textAlign: "center", color: "#3f4860", fontSize: "13px", marginTop: "24px" }}>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#818cf8", fontWeight: "600", textDecoration: "none" }}>Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}