import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import PatientForm from "../pages/PatientForm";
import DoctorList from "../pages/DoctorList";
import DoctorDashboard from "../pages/DoctorDashboard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/patient/form" element={<PatientForm />} />
      <Route path="/patient/doctors" element={<DoctorList />} />
      <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
    </Routes>
  );
}
