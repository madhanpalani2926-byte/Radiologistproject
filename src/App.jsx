import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./Loginpage/Login";
import Signup from "./Loginpage/Signup";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}