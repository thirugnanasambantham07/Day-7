import React, { useState } from "react";

function App() {
  const [good, setGood] = useState(0);
  const [average, setAverage] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📊 Feedback Collector App</h2>

      <div style={styles.buttonGroup}>
        <button style={styles.good} onClick={() => setGood(good + 1)}>
          👍 GOOD
        </button>
        <button style={styles.average} onClick={() => setAverage(average + 1)}>
          😐 AVERAGE
        </button>
        <button style={styles.bad} onClick={() => setBad(bad + 1)}>
          👎 BAD
        </button>
      </div>

      <p style={styles.result}>
        <span style={{ color: "green" }}>Good: {good}</span> |{" "}
        <span style={{ color: "orange" }}>Average: {average}</span> |{" "}
        <span style={{ color: "red" }}>Bad: {bad}</span>
      </p>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
    background: "#f9fafb",
  },
  title: {
    marginBottom: "20px",
    color: "#1e293b",
  },
  buttonGroup: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
  },
  good: {
    padding: "10px 20px",
    fontSize: "1rem",
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  average: {
    padding: "10px 20px",
    fontSize: "1rem",
    background: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  bad: {
    padding: "10px 20px",
    fontSize: "1rem",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  result: {
    fontSize: "1.2rem",
    fontWeight: "bold",
  },
};

export default App;
