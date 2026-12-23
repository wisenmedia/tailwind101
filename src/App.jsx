import { useState } from "react";
import "./App.css";

function App() {
  return (
    <div className="h-screen flex  flex-col justify-center  items-center">
      <div className="bg-green-500 h-25  w-25">Mobile Apps</div>
      <div className="bg-red-500  w-25 h-25">Web Apps </div>
      <div className="bg-blue-500 h-25 w-25">VR Apps</div>
    </div>
  );
}

export default App;
