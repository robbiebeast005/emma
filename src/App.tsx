import { Routes, Route } from "react-router-dom";
import './App.css'

import Entrance from './Entrance';
import Museum from './Museum';
import MovingBackground from "./MovingBackground";
import Page from "./Page";
import Quiz from "./Quiz";

function App() {  

  return (
      <Routes>
        <Route path="/" element={
          <div>
            <MovingBackground />
            <Entrance />
          </div>
        } />
        <Route path="museum" element={<Page />} />
        <Route path="museum/page" element={<Page />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
  )
}

export default App
