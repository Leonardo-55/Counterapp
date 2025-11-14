import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Counter App </h1>
      <h2>{count}</h2>

      <button
        onClick={() => setCount(count + 1)}
        style={{ marginRight: "10px", padding: "10px 20px" }}
      >
        Increase
      </button>

      <button
        onClick={() => setCount(count - 1)}
        style={{ marginRight: "10px", padding: "10px 20px" }}
      >
        Decrease
      </button>

      <button
        onClick={() => setCount(0)}
        style={{ padding: "10px 20px" }}
      >
        Reset
      </button>
    </div>
  );
}

export default App;
