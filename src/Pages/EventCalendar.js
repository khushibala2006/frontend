import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import './EventCalendar.css';

const EventCalendar = () => {
  // Sample events data
  const events = [
    {
      title: 'Mid-term Exams',
      start: '2025-11-10',
      end: '2025-11-15',
      backgroundColor: '#ff9f89',
      borderColor: '#ff9f89'
    },
    {
      title: 'Project Submission',
      date: '2025-11-20',
      backgroundColor: '#007bff',
      borderColor: '#007bff'
    }
  ];

  return (
    <div className="event-calendar-container">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
      />
    </div>
  );
};

export default EventCalendar;