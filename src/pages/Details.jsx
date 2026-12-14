import { useNavigate } from "react-router-dom";
import { useResult } from "../ResultContext.jsx";

export default function Details() {
  const nav = useNavigate();
  const { data, save } = useResult();
  const { risk_level, details } = data.result;

  return (
    <>
      <h2 className="title">Details</h2>
      <ul className={`list ${risk_level === "HIGH" ? "high" : "unknown"}`}>
        {details.map((d, i) => <li key={i}>{d}</li>)}
      </ul>
      <div className="row">
        <button className="btn" onClick={() => nav("/result")}>Back</button>
        <button className="btn" onClick={() => { save(null); nav("/"); }}>Return to main page</button>
      </div>
    </>
  );
}