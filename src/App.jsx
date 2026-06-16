import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home"
import "./App.css";

function App() {
  return (
      <div className="app-wrapper">
          <BrowserRouter>
              <Routes>
                  <Route extract path="/" element={<Home />} />
              </Routes>
          </BrowserRouter>
      </div>
  );
}

export default App;