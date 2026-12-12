import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("");

  function update(event) {
    setColor(event.target.value);
  }
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-100 p-6">
        <h1 className="text-4xl font-bold text-gray-800 tracking-tight">
          {" "}
          Color Checker{" "}
        </h1>

        <input
          className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
          value={color}
          onChange={update}
          type="text"
          placeholder="type color name or #code"
        />

        <div
          className="w-full max-w-md h-64 rounded-2xl shadow-xl border-4 border-white transition-all duration-300 "
          style={{ backgroundColor: color || "lightgray" }}
        ></div>
      </div>
    </>
  );
}
export default App;

// Made by Sardar Chandio
// https://github.com/sardar-dev
