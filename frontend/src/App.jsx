import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Index from "./pages/indexPage";
import Lista from "./pages/listPage";
import UjDiak from "./pages/ujPage";
import Modositas from "./pages/modositasPage";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  return (
    <Router>
      {/* NAVBAR (közös minden oldalon) */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Diáknyilvántartó
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#foMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="foMenu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Kezdőlap
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/lista">
                  Diákok listája
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/uj">
                  Új diák
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/modositas">
                  Módosítás
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* OLDALAK */}
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/lista" element={<Lista />} />
        <Route path="/uj" element={<UjDiak />} />
        <Route path="/modositas" element={<Modositas />} />
      </Routes>
    </Router>
  );
}