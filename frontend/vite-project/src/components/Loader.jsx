import "./loader.css";

export default function Loader() {
  return (
    <div className="loader-screen">
      <img src="/missnova.png" alt="MissNova" className="loader-robot" />
      <p className="loader-text">Preparing your learning journey...</p>
    </div>
  );
}