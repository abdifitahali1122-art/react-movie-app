import "./css/app.css";
import { Routes, Route } from "react-router-dom";
import {movieProdiver} from "./contexts/movieContext";
import Home from "./pages/Home";
import Favorite from "./pages/favorite";
import NavBar from "./components/navBar";

function App() {
  return (
    <movieProdiver>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} 
          />
          <Route path="/favorites" element={<Favorite />} />
        </Routes>
      </main>
    </movieProdiver>
  );
}

export default App;