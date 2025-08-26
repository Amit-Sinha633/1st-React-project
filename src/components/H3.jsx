import React from 'react';

const course = [
  { name: "Mern Stack", duration: "4 Months", internship: "3 months", fees: "xyz amount" },
  { name: "UI/UX", duration: "3 Months", internship: "2 months", fees: "xyz amount" },
  { name: "Digital Marketing", duration: "6 Months", internship: "4 months", fees: "xyz amount" },
];

const styles = {
  container: {
    display: 'flex',
    gap: '20px',
    padding: '20px',
    flexWrap: 'wrap',
  },
  card: {
    border: '1px solid #ccc',
    borderRadius: '10px',
    padding: '15px',
    width: '200px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  }
};

function Coursedetails() {
  return (
    <div>
      <div style={styles.container}>
        {course.map((courses, idx) => (
          <div key={idx} style={styles.card}>
            <h2>{courses.name}</h2>
            <p>Duration: {courses.duration}</p>
            <p>Internship: {courses.internship}</p>
            <p>Fees: {courses.fees}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Coursedetails;