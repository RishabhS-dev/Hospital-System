import React, { useEffect, useState } from "react";
import "../styles/DoctorDashboard.css";

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/appointments/doctor/1")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setAppointments(data);
        } else {
          setAppointments([]);
        }
      })
      .catch(() => setAppointments([]));
  }, []);

  const confirmAppointment = (id) => {
    fetch(`http://localhost:8080/api/appointments/${id}/confirm`, {
      method: "PUT",
    })
      .then((res) => res.json())
      .then((updated) => {
        setAppointments((prev) =>
          prev.map((a) => (a.id === id ? updated : a))
        );
      });
  };

  const savePrescription = (id, prescription) => {
    fetch(`http://localhost:8080/api/appointments/${id}/prescription`, {
      method: "PUT",
      headers: { "Content-Type": "text/plain" },
      body: prescription,
    })
      .then((res) => res.json())
      .then((updated) => {
        setAppointments((prev) =>
          prev.map((a) => (a.id === id ? updated : a))
        );
      });
  };

  return (
    <div className="doctor-dashboard">
      <h2>Doctor Dashboard</h2>

      {appointments.length === 0 ? (
        <p>No appointments available</p>
      ) : (
        appointments.map((appt) => (
          <div key={appt.id} className="appointment-card">
            <p><strong>Patient ID:</strong> {appt.patientId}</p>
            <p><strong>Status:</strong> {appt.status}</p>

            {appt.status === "PENDING" && (
              <button
                className="confirm-btn"
                onClick={() => confirmAppointment(appt.id)}
              >
                Confirm Appointment
              </button>
            )}

            {appt.status === "CONFIRMED" && (
              <>
                <textarea
                  placeholder="Write prescription here..."
                  defaultValue={appt.prescription || ""}
                  onBlur={(e) =>
                    savePrescription(appt.id, e.target.value)
                  }
                  className="prescription-box"
                />
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default DoctorDashboard;
