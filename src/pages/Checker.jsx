import { useState } from "react";
import { useNavigate, useParams, Navigate } from "react-router-dom";
import { analyze } from "../gemini.js";
import { useResult } from "../ResultContext.jsx";

const CONFIG = {
  url: {
    title: "URL Checker",
    fields: [{ name: "url", label: "", placeholder: "https://www.link.com", input: "url" }],
  },
  sms: {
    title: "SMS Checker",
    fields: [
      { name: "phone", label: "Phone Number", placeholder: "+4212345678", input: "tel" },
      { name: "text", label: "SMS text", placeholder: "Paste SMS text here...", input: "textarea" },
    ],
  },
  email: {
    title: "Email Checker",
    fields: [
      { name: "email", label: "Email address", placeholder: "scam@gmail.com", input: "email" },
      { name: "text", label: "Email text", placeholder: "Paste email text here...", input: "textarea" },
    ],
  },
};

export default function Checker() {
  const { type } = useParams();
  const cfg = CONFIG[type];
  const nav = useNavigate();
  const { save } = useResult();
  const [values, setValues] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!cfg) return <Navigate to="/" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await analyze(type, values);
      save({ type, title: cfg.title, result });
      nav("/result");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <button type="button" className="back" onClick={() => nav("/")} aria-label="Back">←</button>
      <h2 className="title">{cfg.title}</h2>

      {cfg.fields.map((f) => (
        <label key={f.name} className="field">
          {f.label && <span>{f.label}</span>}
          {f.input === "textarea" ? (
            <textarea
              required
              rows={5}
              maxLength={5000}
              placeholder={f.placeholder}
              value={values[f.name] || ""}
              onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
            />
          ) : (
            <input
              required
              type={f.input}
              placeholder={f.placeholder}
              value={values[f.name] || ""}
              onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
            />
          )}
        </label>
      ))}

      {error && <p className="error">{error}</p>}

      <div className="row">
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Checking..." : "Check"}
        </button>
      </div>
    </form>
  );
}