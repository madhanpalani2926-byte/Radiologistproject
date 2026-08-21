import { Routes, Route } from "react-router-dom";

import Home from "./Home/Home";
import Login from "./Loginpage/Login";
import Signup from "./Loginpage/Signup";

import Doctor from "./Dashboard/Doctor";
import Patient from "./Dashboard/Patient";
import Superadmin from "./Dashboard/Superadmin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/doctor" element={<Doctor />} />
      <Route path="/patient" element={<Patient />} />
      <Route path="/superadmin" element={<Superadmin />} />
    </Routes>
  );
}

export default App;