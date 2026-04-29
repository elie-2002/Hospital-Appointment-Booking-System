import React, { useState } from 'react';
import Navbar from './components/Navbar';
import DoctorsPage from './pages/DoctorsPage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import AppointmentsPage from './pages/AppointmentsPage';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('doctors');

  function renderPage() {
    switch (activePage) {
      case 'doctors':      return <DoctorsPage />;
      case 'book':         return <BookAppointmentPage />;
      case 'appointments': return <AppointmentsPage />;
      default:             return <DoctorsPage />;
    }
  }

  return (
    <div className="app-root">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="app-main">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
