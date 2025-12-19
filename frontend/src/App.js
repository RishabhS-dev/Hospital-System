import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import PatientForm from "./pages/PatientForm";
import DoctorList from "./pages/DoctorList";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientPrescription from "./pages/PatientPrescription";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Patient flow */}
        <Route path="/patient/form" element={<PatientForm />} />
        <Route path="/patient/doctors" element={<DoctorList />} />
        <Route
          path="/patient/prescriptions"
          element={<PatientPrescription />}
        />

        {/* Doctor flow */}
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />

        {/* Fallback */}
        <Route
          path="*"
          element={<h2 style={{ textAlign: "center" }}>Page Not Found</h2>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
