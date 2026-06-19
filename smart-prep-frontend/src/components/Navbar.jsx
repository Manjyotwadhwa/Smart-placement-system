import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV = [
  { path: "/dashboard", label: "Dashboard" },
  { path: "/quiz", label: "Quiz" },
  { path: "/dsa-tracker", label: "DSA Tracker" },
  { path: "/company-prep", label: "Companies" },
  { path: "/study-planner", label: "Study Planner" },
  { path: "/mock-interview", label: "Mock Interview" },
  { path: "/recommendations", label: "Recommendations" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav style={{
      background: "#0d1421", borderBottom: "1px solid #1a2640",
      padding: "0 24px", height: "56px", display: "flex",
      alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 100
    }}>
      <Link to="/dashboard" style={{ textDecoration: "none" }}>
        <span style={{ color: "#3b82f6", fontWeight: "800", fontSize: "18px" }}>Smart</span>
        <span style={{ color: "#f1f5f9", fontWeight: "800", fontSize: "18px" }}>Prep</span>
      </Link>

      <div style={{ display: "flex", gap: "2px" }}>
        {NAV.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} style={{
              textDecoration: "none", padding: "5px 10px",
              borderRadius: "6px", fontSize: "12.5px",
              color: active ? "#3b82f6" : "#64748b",
              background: active ? "#0f1f3d" : "transparent",
              fontWeight: active ? "600" : "400",
              border: active ? "1px solid #1d4ed822" : "1px solid transparent",
            }}>
              {item.label}
            </Link>
          );
        })}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          width: "30px", height: "30px", borderRadius: "50%",
          background: "#1d4ed8", display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: "11px", fontWeight: "700", color: "#bfdbfe"
        }}>
          {user?.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)}
        </div>
        <span style={{ color: "#94a3b8", fontSize: "13px" }}>{user?.name?.split(" ")[0]}</span>
        <button onClick={() => { logout(); navigate("/login"); }} style={{
          background: "transparent", border: "1px solid #1a2640",
          color: "#64748b", padding: "5px 12px", borderRadius: "6px",
          cursor: "pointer", fontSize: "12px"
        }}>Logout</button>
      </div>
    </nav>
  );
}