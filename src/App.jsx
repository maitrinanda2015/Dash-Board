import React from "react";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div style={{ fontFamily: "Poppins, sans-serif" }}>
      <h2
        style={{
          textAlign: "center",
          margin: "10px 0",
          color: "#003366",
        }}
      >
        {/* IoT-Based Smart Water Balance Dashboard (React + D3) */}
      </h2>
      <Dashboard />
    </div>
  );
}




