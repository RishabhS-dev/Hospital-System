package com.hospital.backend.config;

import com.hospital.backend.model.Doctor;
import com.hospital.backend.repository.DoctorRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Component;

@Component
public class DataLoader {

    private final DoctorRepository repo;

    public DataLoader(DoctorRepository repo) {
        this.repo = repo;
    }

    @PostConstruct
    public void loadDoctors() {
        if (repo.count() == 0) {
            repo.save(new Doctor(null, "Dr. Sharma", "Cardiologist"));
            repo.save(new Doctor(null, "Dr. Mehta", "Dermatologist"));
            repo.save(new Doctor(null, "Dr. Rao", "Neurologist"));
        }
    }
}
