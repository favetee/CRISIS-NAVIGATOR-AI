import { useState } from "react";

function App() {
  const [situation, setSituation] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const progress =
    result?.checklistState?.length
      ? Math.round(
          (result.checklistState.filter((c) => c.done).length /
            result.checklistState.length) *
            100
        )
      : 0;

      const feedbackMessage = () => {
  if (!result?.checklistState) return "";

  const done = result.checklistState.filter((c) => c.done).length;
  const total = result.checklistState.length;
  const percent = Math.round((done / total) * 100);

  if (percent === 0) return "Start by marking the documents you already have.";
  if (percent < 40) return "You're getting started — focus on gathering key documents.";
  if (percent < 70) return "Good progress — you're halfway to being ready.";
  if (percent < 100) return "Almost there — just finish the remaining items.";
  return "You're fully prepared — ready to take action.";
};

  const handleAnalyze = async () => {
    if (!situation.trim()) {
      alert("Please describe your situation first.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: situation,
        }),
      });

      const data = await response.json();
      setResult({
  ...data,
  checklistState: data.checklist.map((label, i) => ({
    id: i,
    label,
    done: false,
  })),
});
    } catch (error) {
      alert("Could not connect to backend.");
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.left}>
        <h1 style={styles.logo}>🚀 Crisis Navigator AI</h1>

        <p style={styles.sub}>
          Turn a crisis into a clear action plan.
        </p>

        <textarea
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          placeholder="Describe your situation..."
          style={styles.textarea}
        />

        <button
          onClick={handleAnalyze}
          disabled={loading}
          style={styles.button}
        >
          {loading ? "Analyzing..." : "Analyze My Situation"}
        </button>
      </div>

      <div style={styles.right}>
        {result && (
  <div style={{ marginBottom: "15px" }}>
    <h3>📊 Readiness Progress: {progress}%</h3>
    <div style={{ marginTop: "10px", color: "#94a3b8" }}>
  💡 {feedbackMessage()}
</div>

    <div
      style={{
        width: "100%",
        height: "10px",
        background: "#1f2937",
        borderRadius: "20px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: "100%",
          background:
            progress < 40
              ? "#ef4444"
              : progress < 70
              ? "#f59e0b"
              : "#22c55e",
          transition: "0.3s",
        }}
      />
    </div>

    <p style={{ color: "#94a3b8", marginTop: "6px" }}>
      {progress < 40
        ? "You are just getting started"
        : progress < 70
        ? "You're making progress"
        : "You're almost ready"}
    </p>
  </div>
)}

        {result && (
          <div style={styles.grid}>
            <div style={styles.card}>
              <h3>🚨 Urgency</h3>
              <div style={styles.badge(result.urgency)}>
                {result.urgency}
              </div>
            </div>

            <div style={styles.card}>
              <h3>🎯 Needs Identified</h3>
              {(result.categories || []).map((item, i) => (
                <p key={i}>• {item}</p>
              ))}
            </div>

            {/* PLAN */}
<div style={styles.cardWide}>
  <h3>📅 Action Plan</h3>
  {(result.plan || []).map((step, i) => (
    <p key={i}>• {step}</p>
  ))}
</div>

{/* TIMELINE */}
<div style={styles.cardWide}>
  <h3>🗓 Personalized Timeline</h3>

  <h4>Today</h4>
  {(result.timeline?.today || []).map((item, i) => (
    <p key={`today-${i}`}>• {item}</p>
  ))}

  <h4 style={{ marginTop: "15px" }}>Tomorrow</h4>
  {(result.timeline?.tomorrow || []).map((item, i) => (
    <p key={`tomorrow-${i}`}>• {item}</p>
  ))}

  <h4 style={{ marginTop: "15px" }}>This Week</h4>
  {(result.timeline?.this_week || []).map((item, i) => (
    <p key={`week-${i}`}>• {item}</p>
  ))}
</div>

            <div style={styles.card}>
              <h3>💡 Why Detected</h3>
              {(result.reasons || []).map((reason, i) => (
                <p key={i}>• {reason}</p>
              ))}
            </div>

            <div style={styles.card}>
  <h3>📋 Documents Checklist</h3>

  {result.checklistState.map((item) => (
    <div
      key={item.id}
      onClick={() => {
        setResult((prev) => {
          const updated = prev.checklistState.map((c) =>
            c.id === item.id ? { ...c, done: !c.done } : c
          );
          return { ...prev, checklistState: updated };
        });
      }}
      style={{
        display: "flex",
        alignItems: "center",
        cursor: "pointer",
        marginBottom: "8px",
        padding: "8px",
        borderRadius: "8px",
        background: item.done ? "#0f172a" : "transparent",
      }}
    >
      <span style={{ marginRight: "10px" }}>
        {item.done ? "✅" : "⬜"}
      </span>
      {item.label}
    </div>
  ))}
</div>

            <div style={styles.cardWide}>
              <h3>⭐ Best Match Organization</h3>

              <p>
                <strong>{result.organization?.name}</strong>
              </p>

              <p>📍 {result.organization?.distance}</p>

              {result.organization?.accepts_minors && (
                <p>✅ Accepts minors</p>
              )}

              <div style={{ marginTop: "12px" }}>
                <button
  style={styles.smallButton}
  onClick={() => {
    window.open(`tel:${result.organization?.phone || ""}`);
  }}
>
  📞 Call
</button>

<button
  style={styles.smallButton}
  onClick={() => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        result.organization?.name || ""
      )}`
    );
  }}
>
  🗺 Directions
</button>

<button
  style={styles.smallButton}
  onClick={() => {
    window.open(result.organization?.website || "https://google.com");
  }}
>
  🌐 Website
</button>
              </div>
            </div>

            <div style={styles.cardWide}>
              <h3>🗣 AI Advocate Script</h3>

              <div style={styles.scriptBox}>
                {result.advocate_script}
              </div>
            </div>

            <div style={styles.cardWide}>
              <h3>🔁 Follow Up</h3>

              <p>{result.follow_up_prompt}</p>

              <div style={{ marginTop: "12px" }}>
  <button
    style={styles.smallButton}
    onClick={() =>
      setResult((prev) => ({
        ...prev,
        follow_up_prompt:
          "Great. Mark this as done. Next step: stay in contact with the organization.",
      }))
    }
  >
    Yes
  </button>

  <button
    style={styles.smallButton}
    onClick={() =>
      setResult((prev) => ({
        ...prev,
        follow_up_prompt:
          "No problem. Try again tomorrow or contact support for help.",
      }))
    }
  >
    No
  </button>

  <button
    style={styles.smallButton}
    onClick={() =>
      setResult((prev) => ({
        ...prev,
        follow_up_prompt:
          "Call 211 or reopen the nearest support center for immediate help.",
      }))
    }
  >
    Need Help
  </button>
</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

<div style={{ marginTop: "12px" }}>
  <button
    style={styles.smallButton}
    onClick={() => window.open("tel:211")}
  >
    📞 Call
  </button>

  <button
    style={styles.smallButton}
    onClick={() =>
      window.open(
        `https://www.google.com/maps/search/${encodeURIComponent(
          result.organization?.name || "support center"
        )}`
      )
    }
  >
    🗺 Directions
  </button>

  <button
    style={styles.smallButton}
    onClick={() => window.open("https://www.google.com")}
  >
    🌐 Website
  </button>
</div>

const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#0b1220",
    color: "white",
    fontFamily: "Arial, sans-serif",
  },

  left: {
    width: "35%",
    padding: "40px",
    background: "#0f172a",
  },

  right: {
    width: "65%",
    padding: "30px",
    overflowY: "auto",
  },

  logo: {
    fontSize: "30px",
    marginBottom: "10px",
  },

  sub: {
    color: "#94a3b8",
    marginBottom: "20px",
  },

  textarea: {
    width: "100%",
    height: "180px",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    resize: "none",
    fontSize: "15px",
  },

  button: {
    width: "100%",
    marginTop: "15px",
    padding: "14px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },

  empty: {
    color: "#94a3b8",
    fontSize: "18px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "15px",
  },

  card: {
    background: "#111827",
    border: "1px solid #1f2937",
    borderRadius: "12px",
    padding: "18px",
  },

  cardWide: {
    gridColumn: "span 2",
    background: "#111827",
    border: "1px solid #1f2937",
    borderRadius: "12px",
    padding: "18px",
  },

  badge: (urgency) => ({
    display: "inline-block",
    padding: "8px 14px",
    borderRadius: "999px",
    background:
      urgency === "High"
        ? "#ef4444"
        : urgency === "Medium"
        ? "#f59e0b"
        : "#22c55e",
    color: "white",
    fontWeight: "bold",
  }),

  smallButton: {
    padding: "8px 12px",
    marginRight: "8px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  scriptBox: {
    background: "#0f172a",
    padding: "15px",
    borderRadius: "10px",
    lineHeight: "1.6",
  },
};

export default App;