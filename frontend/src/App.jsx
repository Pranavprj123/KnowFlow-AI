import './App.css'
import { useState, useEffect } from "react";
import { checkHealth } from "./services/api";

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkHealth()
      .then((data) => setHealth(data))
      .catch(() => setError("Backend se connect nahi ho paya"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>KnowFlow AI</h1>

      {loading && <p>Checking backend...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {health && (
        <p style={{ color: "green" }}>
          Backend connected: {health.message}
        </p>
      )}
    </div>
  );
}

export default App;