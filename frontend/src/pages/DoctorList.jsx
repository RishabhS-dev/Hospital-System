import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/DoctorList.css";

function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/doctors")
      .then((res) => res.json())
      .then((data) => setDoctors(Array.isArray(data) ? data : []));
  }, []);

  const bookAppointment = async (doctorId) => {
    await fetch("http://localhost:8080/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patientId: 1, // temporary
        doctorId: doctorId,
      }),
    });

    alert("Appointment request sent");
  };

  const viewPrescription = () => {
    navigate("/patient/prescriptions");
  };

  return (
    <div className="doctor-list-container">
      <h2>Available Doctors</h2>

      {doctors.length === 0 ? (
        <p>No doctors available</p>
      ) : (
        doctors.map((doc) => (
          <div className="doctor-card" key={doc.id}>
            <h3>{doc.name}</h3>
            <p>{doc.specialization}</p>

            <div className="actions">
              <button onClick={() => bookAppointment(doc.id)}>
                Book Appointment
              </button>
              <button className="secondary" onClick={viewPrescription}>
                View Prescription
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default DoctorList;
