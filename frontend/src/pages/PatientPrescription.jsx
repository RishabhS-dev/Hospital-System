import React, { useEffect, useState } from "react";

function PatientPrescription() {
  const [appointments, setAppointments] = useState([]);
  const patientId = 1; // temporary

  useEffect(() => {
    fetch(`http://localhost:8080/api/appointments/patient/${patientId}`)
      .then((res) => res.json())
      .then((data) => setAppointments(Array.isArray(data) ? data : []));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My Prescriptions</h2>

      {appointments.length === 0 ? (
        <div style={styles.emptyState}>
          <p style={styles.emptyText}>No appointments found</p>
        </div>
      ) : (
        <div style={styles.appointmentsList}>
          {appointments.map((appt) => (
            <div key={appt.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <h3 style={styles.doctorName}>Dr. {appt.doctorName}</h3>
                <span style={{
                  ...styles.statusBadge,
                  ...(appt.status === "CONFIRMED" ? styles.statusConfirmed : styles.statusPending)
                }}>
                  {appt.status}
                </span>
              </div>

              <div style={styles.cardBody}>
                {appt.status === "CONFIRMED" ? (
                  <div style={styles.prescriptionSection}>
                    <p style={styles.prescriptionLabel}>Prescription:</p>
                    <p style={styles.prescriptionText}>
                      {appt.prescription || "No prescription added"}
                    </p>
                  </div>
                ) : (
                  <p style={styles.notAvailable}>Prescription not available yet</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 30px",
    maxWidth: "900px",
    margin: "0 auto",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
  },
  title: {
    fontSize: "28px",
    fontWeight: "600",
    color: "#1a202c",
    marginBottom: "30px",
    letterSpacing: "-0.5px",
  },
  emptyState: {
    backgroundColor: "white",
    padding: "60px 40px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  emptyText: {
    color: "#718096",
    fontSize: "16px",
    margin: 0,
  },
  appointmentsList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    transition: "box-shadow 0.2s ease",
    cursor: "pointer",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
    paddingBottom: "16px",
    borderBottom: "1px solid #e2e8f0",
  },
  doctorName: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#2d3748",
    margin: 0,
  },
  statusBadge: {
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  statusConfirmed: {
    backgroundColor: "#d4edda",
    color: "#155724",
  },
  statusPending: {
    backgroundColor: "#fff3cd",
    color: "#856404",
  },
  cardBody: {
    marginTop: "12px",
  },
  prescriptionSection: {
    backgroundColor: "#f7fafc",
    padding: "16px",
    borderRadius: "8px",
    borderLeft: "4px solid #4299e1",
  },
  prescriptionLabel: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#4a5568",
    marginBottom: "8px",
    marginTop: 0,
  },
  prescriptionText: {
    fontSize: "15px",
    color: "#2d3748",
    lineHeight: "1.6",
    margin: 0,
    whiteSpace: "pre-wrap",
  },
  notAvailable: {
    color: "#a0aec0",
    fontSize: "15px",
    fontStyle: "italic",
    margin: 0,
  },
};

export default PatientPrescription;