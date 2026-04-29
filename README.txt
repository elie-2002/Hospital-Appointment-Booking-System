========================================
  Hospital Appointment Booking System
========================================

PREREQUISITES
-------------
- Java 17+
- Maven 3.8+
- Node.js 18+ and npm
- PostgreSQL 14+

----------------------------------------
PART 1 — SPRING BOOT BACKEND
----------------------------------------

1. Create the PostgreSQL database:
   Open psql or pgAdmin and run:
     CREATE DATABASE hospital_db;

2. Configure credentials (if different from defaults):
   Open: Hospital-Appointment-Booking-System/src/main/resources/application.properties
   Update the following if needed:
     spring.datasource.url=jdbc:postgresql://localhost:5432/hospital_db
     spring.datasource.username=postgres
     spring.datasource.password=postgres

3. Run the backend:
   Open a terminal in the Hospital-Appointment-Booking-System/ folder and run:
     ./mvnw spring-boot:run        (Linux/macOS)
     mvnw.cmd spring-boot:run      (Windows)

   The API will start at: http://localhost:8080

API ENDPOINTS:
  GET    /api/doctors           - Get all doctors
  GET    /api/doctors/{id}      - Get doctor by ID
  POST   /api/doctors           - Add a new doctor
  PUT    /api/doctors/{id}      - Update doctor details

  GET    /api/appointments      - Get all appointments
  POST   /api/appointments      - Book a new appointment
  DELETE /api/appointments/{id} - Cancel an appointment

----------------------------------------
PART 2 — REACT FRONTEND
----------------------------------------

1. Open a terminal in the hospital-frontend/ folder.

2. Install dependencies:
     npm install

3. Start the development server:
     npm start

   The app will open at: http://localhost:3000

PAGES:
  - Doctors         : View all doctors, add a new doctor
  - Book Appointment: Fill form to book an appointment
  - Appointments    : View all appointments, cancel any appointment

----------------------------------------
NOTES
----------------------------------------
- Start the backend BEFORE the frontend.
- CORS is configured to allow requests from http://localhost:3000.
- The database schema is auto-created by Hibernate (ddl-auto=update).
- Tables created: doctors, appointments

========================================
