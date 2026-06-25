import React, { useState } from "react";

function App() {
  const [color, setColor] = useState("#3498db");

  const copyColor = () => {
    navigator.clipboard.writeText(color);
    alert("Color code copied: " + color);
  };

  const randomColor = () => {
    const randomHex =
      "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    setColor(randomHex);
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>🎨 Color Picker App</h1>

      <div
        style={{
          width: "250px",
          height: "250px",
          margin: "20px auto",
          border: "3px solid black",
          borderRadius: "10px",
          backgroundColor: color,
        }}
      ></div>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        style={{
          width: "100px",
          height: "50px",
          cursor: "pointer",
        }}
      />

      <h2>{color}</h2>

      <button
        onClick={copyColor}
        style={{
          padding: "10px 20px",
          margin: "10px",
          cursor: "pointer",
        }}
      >
        Copy Color
      </button>

      <button
        onClick={randomColor}
        style={{
          padding: "10px 20px",
          margin: "10px",
          cursor: "pointer",
        }}
      >
        Random Color
      </button>
    </div>
  );
}

export default App;