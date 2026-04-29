package Hospital.Appointment.Booking.System.repository;

import Hospital.Appointment.Booking.System.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
}
