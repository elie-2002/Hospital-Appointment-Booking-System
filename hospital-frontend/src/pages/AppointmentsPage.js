import React, { useState, useEffect } from 'react';

const APPOINTMENTS_API = 'http://localhost:8080/api/appointments';
const DOCTORS_API = 'http://localhost:8080/api/doctors';

function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  function fetchData() {
    Promise.all([
      fetch(APPOINTMENTS_API).then(res => res.json()),
      fetch(DOCTORS_API).then(res => res.json()),
    ])
      .then(([appts, docs]) => {
        setAppointments(appts);
        const map = {};
        docs.forEach(d => { map[d.id] = d.fullName; });
        setDoctors(map);
      })
      .catch(() => setError('Failed to load appointments.'));
  }

  function handleCancel(id) {
    fetch(`${APPOINTMENTS_API}/${id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error();
        setAppointments(prev => prev.filter(a => a.id !== id));
      })
      .catch(() => setError('Failed to cancel appointment.'));
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>All Appointments</h2>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.card}>
        {appointments.length === 0 ? (
          <p style={styles.empty}>No appointments found.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                {['ID', 'Patient Name', 'Patient ID', 'Doctor', 'Date', 'Time Slot', 'Action'].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {appointments.map(appt => (
                <tr key={appt.id} style={styles.tr}>
                  <td style={styles.td}>{appt.id}</td>
                  <td style={styles.td}>{appt.patientName}</td>
                  <td style={styles.td}>{appt.patientId}</td>
                  <td style={styles.td}>{doctors[appt.doctorId] || `Doctor #${appt.doctorId}`}</td>
                  <td style={styles.td}>{appt.appointmentDate}</td>
                  <td style={styles.td}>
                    <span style={styles.badge}>{appt.timeSlot}</span>
                  </td>
                  <td style={styles.td}>
                    <button
                      style={styles.cancelBtn}
                      onClick={() => handleCancel(appt.id)}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '32px', maxWidth: '1100px', margin: '0 auto' },
  heading: { fontSize: '26px', fontWeight: '700', color: '#1a73e8', marginBottom: '24px' },
  card: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '24px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    overflowX: 'auto',
  },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    textAlign: 'left',
    padding: '10px 14px',
    backgroundColor: '#f0f4ff',
    color: '#1a73e8',
    fontWeight: '600',
    fontSize: '13px',
    borderBottom: '2px solid #d0dff8',
  },
  tr: { borderBottom: '1px solid #eee' },
  td: { padding: '10px 14px', fontSize: '14px', color: '#333' },
  badge: {
    backgroundColor: '#e8f0fe',
    color: '#1a73e8',
    padding: '3px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
  },
  cancelBtn: {
    padding: '6px 16px',
    backgroundColor: '#d93025',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '13px',
  },
  error: { color: '#c62828', backgroundColor: '#fce8e6', padding: '10px 14px', borderRadius: '6px', fontSize: '14px', marginBottom: '16px' },
  empty: { color: '#888', fontSize: '14px' },
};

export default AppointmentsPage;
