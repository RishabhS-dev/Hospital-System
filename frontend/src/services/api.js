const BASE_URL = "http://localhost:8080/api";

export const getDoctors = () =>
  fetch(`${BASE_URL}/doctors`).then(res => res.json());

export const savePatient = (data) =>
  fetch(`${BASE_URL}/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const bookAppointment = (data) =>
  fetch(`${BASE_URL}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
