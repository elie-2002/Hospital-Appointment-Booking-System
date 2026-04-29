import React, { useState, useEffect } from 'react';

const API = 'http://localhost:8080/api/doctors';

const emptyForm = { fullName: '', specialization: '', department: '', available: true };

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchDoctors();
  }, []);

  function fetchDoctors() {
    fetch(API)
      .then(res => res.json())
      .then(setDoctors)
      .catch(() => setError('Failed to load doctors.'));
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => {
        setSuccess('Doctor added successfully.');
        setForm(emptyForm);
        fetchDoctors();
      })
      .catch(() => setError('Failed to add doctor.'));
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Doctors</h2>

      <div style={styles.card}>
        <h3 style={styles.subheading}>Add New Doctor</h3>
        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            name="specialization"
            placeholder="Specialization"
            value={form.specialization}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            required
          />
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="available"
              checked={form.available}
              onChange={handleChange}
            />
            &nbsp;Available
          </label>
          <button type="submit" style={styles.submitBtn}>Add Doctor</button>
        </form>
      </div>

      <div style={styles.card}>
        <h3 style={styles.subheading}>All Doctors</h3>
        {doctors.length === 0 ? (
          <p style={styles.empty}>No doctors found.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                {['ID', 'Full Name', 'Specialization', 'Department', 'Available'].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {doctors.map(doc => (
                <tr key={doc.id} style={styles.tr}>
                  <td style={styles.td}>{doc.id}</td>
                  <td style={styles.td}>{doc.fullName}</td>
                  <td style={styles.td}>{doc.specialization}</td>
                  <td style={styles.td}>{doc.department}</td>
                  <td style={styles.td}>
                    <span style={doc.available ? styles.badgeGreen : styles.badgeRed}>
                      {doc.available ? 'Yes' : 'No'}
                    </span>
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
  page: { padding: '32px', maxWidth: '960px', margin: '0 auto' },
  heading: { fontSize: '26px', fontWeight: '700', color: '#1a73e8', marginBottom: '24px' },
  subheading: { fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: '#333' },
  card: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '24px',
    marginBottom: '28px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
  },
  form: { display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' },
  input: {
    flex: '1 1 180px',
    padding: '10px 14px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '14px',
    outline: 'none',
  },
  checkboxLabel: { fontSize: '14px', display: 'flex', alignItems: 'center', color: '#444' },
  submitBtn: {
    padding: '10px 24px',
    backgroundColor: '#1a73e8',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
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
  badgeGreen: {
    backgroundColor: '#e6f4ea',
    color: '#2e7d32',
    padding: '3px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
  },
  badgeRed: {
    backgroundColor: '#fce8e6',
    color: '#c62828',
    padding: '3px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
  },
  error: { color: '#c62828', fontSize: '13px', marginBottom: '8px' },
  success: { color: '#2e7d32', fontSize: '13px', marginBottom: '8px' },
  empty: { color: '#888', fontSize: '14px' },
};

export default DoctorsPage;
