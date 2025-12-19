Hospital Appointment Management System
Overview

This project is a full-stack Hospital Appointment Management System that allows patients to book appointments with doctors and view prescriptions, while doctors can manage appointments and add prescriptions. The system follows a real-world hospital workflow and ensures data persistence using a relational database.

Tech Stack

Frontend

React

React Router

CSS

Backend

Spring Boot

Spring Data JPA

REST APIs

Database

MySQL

Features
Patient Features

Register patient details

View list of available doctors

Book appointment with a doctor

View appointment status

View prescription after doctor confirmation

Doctor Features

View appointments

Confirm patient appointments

Add prescription after confirmation

System Features

Real-time frontend–backend communication

Persistent data storage using MySQL

REST-based architecture

Clean separation of frontend, backend, and database layers

Project Modules

Landing and role selection module

Patient management module

Doctor management module

Appointment booking module

Doctor dashboard module

Prescription management module

Database and persistence module

Database Tables
doctor

Stores doctor details

id

name

specialization

patient

Stores patient information

id

full_name

age

gender

email

phone

symptoms

appointment

Core transactional table

id

patient_id

doctor_id

doctor_name

status (PENDING / CONFIRMED)

prescription

Application Workflow

Patient registers and views available doctors

Patient books an appointment

Appointment is stored with status PENDING

Doctor views appointment and confirms it

Doctor adds prescription

Patient views confirmed prescription

How to Run the Project
Prerequisites

Node.js and npm

Java JDK

Maven

MySQL

Backend Setup

Navigate to backend folder

cd backend


Start Spring Boot backend

mvn spring-boot:run


Backend runs on

http://localhost:8080

Frontend Setup

Navigate to frontend folder

cd frontend


Install dependencies

npm install


Start React app

npm start


Frontend runs on

http://localhost:3000

Important API Endpoints

GET /api/doctors

POST /api/appointments

GET /api/appointments

GET /api/appointments/patient/{patientId}

PUT /api/appointments/{id}/confirm

PUT /api/appointments/{id}/prescription

Demo Notes

Patient and doctor IDs are currently hardcoded for demonstration

Authentication can be added in future using JWT

Database tables are auto-created using JPA

Future Enhancements

Authentication and role-based access

Appointment time slots

Patient and doctor login

Deployment on cloud platform

UI enhancements

Conclusion

This project demonstrates a complete full-stack application with real-world hospital workflow, including appointment booking, confirmation, and prescription management using React, Spring Boot, and MySQL.
