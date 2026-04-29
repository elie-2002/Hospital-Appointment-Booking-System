import React from 'react';

function Navbar({ activePage, setActivePage }) {
  const links = [
    { key: 'doctors', label: 'Doctors' },
    { key: 'book', label: 'Book Appointment' },
    { key: 'appointments', label: 'Appointments' },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>🏥 Hospital Booking</div>
      <div style={styles.links}>
        {links.map(link => (
          <button
            key={link.key}
            onClick={() => setActivePage(link.key)}
            style={{
              ...styles.btn,
              ...(activePage === link.key ? styles.activeBtn : {}),
            }}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1a73e8',
    padding: '0 32px',
    height: '60px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
  },
  brand: {
    color: '#fff',
    fontSize: '20px',
    fontWeight: '700',
    letterSpacing: '0.5px',
  },
  links: {
    display: 'flex',
    gap: '8px',
  },
  btn: {
    background: 'transparent',
    border: '2px solid transparent',
    color: '#fff',
    padding: '6px 18px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  activeBtn: {
    backgroundColor: '#fff',
    color: '#1a73e8',
    fontWeight: '700',
  },
};

export default Navbar;
