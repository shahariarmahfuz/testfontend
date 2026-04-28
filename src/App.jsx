import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/hello`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message || "Connected"))
      .catch(() => setMessage("Backend connection failed"));
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>My Vercel Frontend</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
