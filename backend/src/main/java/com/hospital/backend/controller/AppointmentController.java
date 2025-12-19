package com.hospital.backend.controller;

import com.hospital.backend.model.Appointment;
import com.hospital.backend.model.Doctor;
import com.hospital.backend.repository.AppointmentRepository;
import com.hospital.backend.repository.DoctorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentRepository appointmentRepo;
    private final DoctorRepository doctorRepo;

    public AppointmentController(
            AppointmentRepository appointmentRepo,
            DoctorRepository doctorRepo
    ) {
        this.appointmentRepo = appointmentRepo;
        this.doctorRepo = doctorRepo;
    }

    // ✅ Patient books appointment
    @PostMapping
    public Appointment book(@RequestBody Appointment a) {
        Doctor d = doctorRepo.findById(a.getDoctorId()).orElseThrow();
        a.setDoctorName(d.getName());
        a.setStatus("PENDING");
        return appointmentRepo.save(a);
    }

    // ✅ Patient views appointments + prescription
    @GetMapping("/patient/{patientId}")
    public List<Appointment> forPatient(@PathVariable Long patientId) {
        return appointmentRepo.findByPatientId(patientId);
    }

    // ✅ Doctor confirms appointment
    @PutMapping("/{id}/confirm")
    public Appointment confirm(@PathVariable Long id) {
        Appointment a = appointmentRepo.findById(id).orElseThrow();
        a.setStatus("CONFIRMED");
        return appointmentRepo.save(a);
    }

    @GetMapping("/doctor/{doctorId}")
public List<Appointment> forDoctor(@PathVariable Long doctorId) {
    return appointmentRepo.findByDoctorId(doctorId);
}


    // ✅ Doctor adds prescription
    @PutMapping("/{id}/prescription")
    public Appointment addPrescription(
            @PathVariable Long id,
            @RequestBody String prescription
    ) {
        Appointment a = appointmentRepo.findById(id).orElseThrow();
        a.setPrescription(prescription);
        return appointmentRepo.save(a);
    }
}
