import React from 'react'






function PersonCards() {
  const people = [
  { id: 1, name: 'Amit', age: 19, profession: 'Engineer' },
  { id: 2, name: 'Ram', age: 30, profession: 'Designer' },
  { id: 3, name: 'Sham', age: 28, profession: 'Developer' },
];
  return (
    <div style={styles.container}>
      {people.map((person) => (
        <div key={person.id} style={styles.card}>
          <h2>{person.name}</h2>
          <p>Age: {person.age}</p>
          <p>Profession: {person.profession}</p>
        </div>
      ))}
    </div>
  );
};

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
  },
};

export default PersonCards;
