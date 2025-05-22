//import { useState } from "react";

import { Route, Routes } from "react-router-dom";
import "./App.css";

import "../node_modules/bootstrap/dist/css/bootstrap.min.css";

import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js";
//import "../node_modules/bootstrap/dist/js/bootstrap.min.js";
import Home from "./pages/home/Home";

function App() {
  return (
    <>
      <Routes>
        {/*<Route path="/login" element={<Login />} />*/}
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
