import { useState } from "react";
import "./App.css";

function App() {
  return (
    <div className="h-screen flex  flex-col text-white font-semibold ">
      <div className="bg-green-500 h-25  w-25">Mobile Apps</div>
      <div className="bg-red-500  w-25 h-25">Web Apps </div>
      <div className="bg-blue-500 h-25 w-25">VR Apps</div>
      <div className="bg-indigo-500 text-white m-4 w-20 p-2 rounded font-semibold hover:bg-blue-700 cursor-pointer">
        <button>Click Me</button>
      </div>
    </div>
  );
}

export default App;
