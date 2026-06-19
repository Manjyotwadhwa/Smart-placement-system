import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard, BookOpen, CheckSquare, Building2,
  Lightbulb, CalendarDays, LogOut, ChevronRight,Code2,Mic
} from "lucide-react";

const NAV = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/assessment", label: "Technical Assessment", icon: BookOpen },
  { path: "/revision", label: "Revision Tracker", icon: CheckSquare },
   { path: "/coding", label: "Coding Practice", icon: Code2 },
    { path: "/mock-interview", label: "AI Mock Interview", icon: Mic },
  { path: "/company-prep", label: "Company Preparation", icon: Building2 },
  { path: "/recommendations", label: "Recommendations", icon: Lightbulb },
  { path: "/study-planner", label: "Study Planner", icon: CalendarDays },
];

const s = {
  sidebar: {
    width: "240px", minHeight: "100vh", background: "#0d0d14",
    borderRight: "1px solid #12192b", display: "flex",
    flexDirection: "column", flexShrink: 0,
    position: "sticky", top: 0, height: "100vh", overflowY: "auto"
  },
  logo: { padding: "20px 20px 16px", borderBottom: "1px solid #12192b" },
  logoText: { fontSize: "15px", fontWeight: "700", letterSpacing: "-0.3px", color: "#f1f5f9" },
  logoSub: { fontSize: "10px", color: "#334155", marginTop: "2px", letterSpacing: "0.08em", textTransform: "uppercase" },
  navSection: { padding: "20px 12px 8px" },
  navLabel: { fontSize: "10px", fontWeight: "600", color: "#1e3a5f", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0 8px" },
  navItem: (active) => ({
    display: "flex", alignItems: "center", gap: "10px",
    padding: "7px 10px", borderRadius: "6px", fontSize: "13px",
    textDecoration: "none", margin: "1px 0",
    color: active ? "#e2e8f0" : "#4b6280",
    background: active ? "#12192b" : "transparent",
    fontWeight: active ? "500" : "400",
    transition: "all 0.15s",
  }),
  footer: { padding: "16px 12px", borderTop: "1px solid #12192b", marginTop: "auto" },
  userRow: { display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px", borderRadius: "6px", marginBottom: "4px" },
  avatar: { width: "28px", height: "28px", borderRadius: "50%", background: "#1e3a5f", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", color: "#3b82f6", flexShrink: 0 },
  userName: { color: "#cbd5e1", fontSize: "12px", fontWeight: "500" },
  userRole: { color: "#334155", fontSize: "10px" },
  logoutBtn: { display: "flex", alignItems: "center", gap: "8px", padding: "7px 10px", borderRadius: "6px", fontSize: "12px", color: "#4b6280", cursor: "pointer", background: "transparent", border: "none", width: "100%", transition: "all 0.15s" },
};

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const initials = user?.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "U";

  return (
    <div style={{ display: "flex", background: "#0a0a0f", minHeight: "100vh" }}>
      <div style={s.sidebar}>
        <div style={s.logo}>
          <div style={s.logoText}>SmartPrep</div>
          <div style={s.logoSub}>Placement Preparation</div>
        </div>

        <div style={s.navSection}>
          <div style={s.navLabel}>Navigation</div>
          <div style={{ marginTop: "6px" }}>
            {NAV.map((item) => {
              const active = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} style={s.navItem(active)}>
                  <Icon size={14} strokeWidth={active ? 2 : 1.5} />
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {active && <ChevronRight size={12} />}
                </Link>
              );
            })}
          </div>
        </div>

        <div style={s.footer}>
          <div style={s.userRow}>
            <div style={s.avatar}>{initials}</div>
            <div>
              <div style={s.userName}>{user?.name?.split(" ")[0]} {user?.name?.split(" ")[1]?.[0]}.</div>
              <div style={s.userRole}>{user?.role === "admin" ? "Administrator" : "Student"}</div>
            </div>
          </div>
          <button style={s.logoutBtn} onClick={() => { logout(); navigate("/login"); }}>
            <LogOut size={13} />
            Sign out
          </button>
        </div>
      </div>

      <main style={{ flex: 1, overflow: "auto", minHeight: "100vh" }} className="fade-in">
        {children}
      </main>
    </div>
  );
}