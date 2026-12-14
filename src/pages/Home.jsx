import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();
  return (
    <>
      <h1 className="logo">PHISHNET</h1>
      <p className="subtitle">Select what you want to check</p>
      <div className="row">
        <button className="btn" onClick={() => nav("/check/url")}>URL</button>
        <button className="btn" onClick={() => nav("/check/sms")}>SMS</button>
        <button className="btn" onClick={() => nav("/check/email")}>Email</button>
      </div>
    </>
  );
}