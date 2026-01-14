function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Audio Source Separation</h2>
      <button
        onClick={() => {
          console.log("Separate Audio clicked");
        }}
      >
        Separate Audio
      </button>
    </div>
  );
}

export default App;
