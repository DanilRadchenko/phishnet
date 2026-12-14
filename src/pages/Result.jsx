import { useNavigate } from "react-router-dom";
import { useResult } from "../ResultContext.jsx";

const LABELS = {
  HIGH: { cls: "high", title: "High Risk" },
  UNKNOWN: { cls: "unknown", title: "Risk level unknown" },
  SAFE: { cls: "safe", title: "Zero Risk" },
};

export default function Result() {
  const nav = useNavigate();
  const { data, save } = useResult();
  const { title, result, type } = data;
  const label = LABELS[result.risk_level];
  const risky = result.risk_level !== "SAFE";

  const home = () => {
    save(null);
    nav("/");
  };

  return (
    <>
      <h2 className="title">{title}</h2>

      <div className={`alert ${label.cls}`}>
        <strong>ⓘ {label.title}{result.risk_level === "HIGH" ? ` ${type.toUpperCase()}` : ""}</strong>
        <p>{result.summary}</p>
      </div>

      <div className="row">
        {risky ? (
          <>
            <button className="btn" onClick={() => nav(`/check/${type}`)}>Return</button>
            <button className="btn" onClick={() => nav("/actions")}>Take Action</button>
            <button className="btn" onClick={() => nav("/details")}>Details</button>
          </>
        ) : (
          <button className="btn" onClick={home}>Return to main page</button>
        )}
      </div>
    </>
  );
}