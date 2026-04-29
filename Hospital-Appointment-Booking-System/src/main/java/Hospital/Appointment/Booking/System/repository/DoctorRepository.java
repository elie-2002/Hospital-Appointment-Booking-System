package Hospital.Appointment.Booking.System.repository;

import Hospital.Appointment.Booking.System.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
}
