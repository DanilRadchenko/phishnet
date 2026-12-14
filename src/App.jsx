import { Routes, Route, Navigate } from "react-router-dom";
import { useResult } from "./ResultContext.jsx";
import Home from "./pages/Home.jsx";
import Checker from "./pages/Checker.jsx";
import Result from "./pages/Result.jsx";
import Details from "./pages/Details.jsx";
import Actions from "./pages/Actions.jsx";


// Details и Actions доступны только при HIGH или UNKNOWN
function RequireRisk({ children }) {
  const { data } = useResult();
  const ok = data && (data.result.risk_level === "HIGH" || data.result.risk_level === "UNKNOWN");
  return ok ? children : <Navigate to="/" replace />;
}

function RequireResult({ children }) {
  const { data } = useResult();
  return data ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <div className="app">
      <div className="card">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/check/:type" element={<Checker />} />
          <Route path="/result" element={<RequireResult><Result /></RequireResult>} />
          <Route path="/details" element={<RequireRisk><Details /></RequireRisk>} />
          <Route path="/actions" element={<RequireRisk><Actions /></RequireRisk>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}