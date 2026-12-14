import { useNavigate } from "react-router-dom";
import { useResult } from "../ResultContext.jsx";

export default function Actions() {
  const nav = useNavigate();
  const { data, save } = useResult();

  return (
    <>
      <h2 className="title">Suggested actions</h2>
      <ul className="list actions">
        {data.result.suggested_actions.map((a, i) => <li key={i}>{a}</li>)}
      </ul>
      <div className="row">
        <button className="btn" onClick={() => nav("/result")}>Back</button>
        <button className="btn" onClick={() => { save(null); nav("/"); }}>Return to main page</button>
      </div>
    </>
  );
}