import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Assessment from "./pages/Assessment";
import RevisionTracker from "./pages/RevisionTracker";
import CompanyPrep from "./pages/CompanyPrep";
import Recommendations from "./pages/Recommendations";
import StudyPlanner from "./pages/StudyPlanner";
import CodingPractice from "./pages/CodingPractice";
import MockInterview from "./pages/MockInterview";

const PrivateRoute = ({ children }) => {
  const { token, loading } = useAuth();
  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "20px", height: "20px", border: "2px solid #1e293b", borderTopColor: "#3b82f6", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
    </div>
  );
  return token ? <Layout>{children}</Layout> : <Navigate to="/login" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/assessment" element={<PrivateRoute><Assessment /></PrivateRoute>} />
      <Route path="/revision" element={<PrivateRoute><RevisionTracker /></PrivateRoute>} />
      <Route path="/company-prep" element={<PrivateRoute><CompanyPrep /></PrivateRoute>} />
      <Route path="/recommendations" element={<PrivateRoute><Recommendations /></PrivateRoute>} />
      <Route path="/study-planner" element={<PrivateRoute><StudyPlanner /></PrivateRoute>} />
      <Route path="/coding" element={<PrivateRoute><CodingPractice /></PrivateRoute>} />
      <Route path="/mock-interview" element={<PrivateRoute><MockInterview /></PrivateRoute>} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
          .fade-in { animation: fadeIn 0.2s ease; }
        `}</style>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}