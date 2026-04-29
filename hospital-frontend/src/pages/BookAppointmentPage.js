import React, { useState, useEffect } from 'react';

const DOCTORS_API = 'http://localhost:8080/api/doctors';
const APPOINTMENTS_API = 'http://localhost:8080/api/appointments';

const TIME_SLOTS = ['08:00-09:00', '10:00-11:00', '14:00-15:00'];

const emptyForm = {
  patientName: '',
  patientId: '',
  doctorId: '',
  appointmentDate: '',
  timeSlot: '',
};

function BookAppointmentPage() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetch(DOCTORS_API)
      .then(res => res.json())
      .then(setDoctors)
      .catch(() => setMessage({ text: 'Failed to load doctors.', type: 'error' }));
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    const payload = { ...form, doctorId: Number(form.doctorId) };

    fetch(APPOINTMENTS_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => {
        setMessage({ text: 'Appointment booked successfully!', type: 'success' });
        setForm(emptyForm);
      })
      .catch(() => setMessage({ text: 'Failed to book appointment. Please try again.', type: 'error' }));
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Book an Appointment</h2>

      <div style={styles.card}>
        {message.text && (
          <p style={message.type === 'success' ? styles.success : styles.error}>
            {message.text}
          </p>
        )}
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Patient Name</label>
            <input
              style={styles.input}
              name="patientName"
              placeholder="Enter patient name"
              value={form.patientName}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Patient ID</label>
            <input
              style={styles.input}
              name="patientId"
              placeholder="Enter patient ID"
              value={form.patientId}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Doctor</label>
            <select
              style={styles.input}
              name="doctorId"
              value={form.doctorId}
              onChange={handleChange}
              required
            >
              <option value="">-- Select a Doctor --</option>
              {doctors.map(doc => (
                <option key={doc.id} value={doc.id}>
                  {doc.fullName} — {doc.specialization} ({doc.available ? 'Available' : 'Unavailable'})
                </option>
              ))}
            </select>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Appointment Date</label>
            <input
              style={styles.input}
              type="date"
              name="appointmentDate"
              value={form.appointmentDate}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Time Slot</label>
            <select
              style={styles.input}
              name="timeSlot"
              value={form.timeSlot}
              onChange={handleChange}
              required
            >
              <option value="">-- Select a Time Slot --</option>
              {TIME_SLOTS.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>

          <button type="submit" style={styles.submitBtn}>Book Appointment</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '32px', maxWidth: '600px', margin: '0 auto' },
  heading: { fontSize: '26px', fontWeight: '700', color: '#1a73e8', marginBottom: '24px' },
  card: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '32px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#555' },
  input: {
    padding: '10px 14px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '14px',
    outline: 'none',
    backgroundColor: '#fff',
  },
  submitBtn: {
    padding: '12px',
    backgroundColor: '#1a73e8',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '15px',
    marginTop: '8px',
  },
  error: { color: '#c62828', backgroundColor: '#fce8e6', padding: '10px 14px', borderRadius: '6px', fontSize: '14px' },
  success: { color: '#2e7d32', backgroundColor: '#e6f4ea', padding: '10px 14px', borderRadius: '6px', fontSize: '14px' },
};

export default BookAppointmentPage;
