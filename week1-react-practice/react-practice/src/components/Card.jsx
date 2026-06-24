import React from 'react';

export default function Card(props) {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1.5rem', margin: '1rem 0', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', backgroundColor: '#fff' }}>
      <h3>{props.heading}</h3>
      <p>{props.body}</p>
    </div>
  );
}