function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f7fa",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "12px",
          width: "500px",
          boxShadow: "0 0 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1>Crisis Navigator AI</h1>

        <p>
          Describe what's happening, and we'll help you find the next steps.
        </p>

        <textarea
          placeholder="Describe your situation here..."
          rows="6"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
            marginBottom: "20px",
          }}
        />

        <button
          style={{
            padding: "12px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Analyze My Situation
        </button>
      </div>
    </div>
  );
}

export default App;