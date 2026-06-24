import React from 'react';

export default function Header(props) {
  return (
    <header style={{ backgroundColor: '#2c3e50', padding: '1rem', color: 'white', textAlign: 'center' }}>
      <h1>{props.title}</h1>
    </header>
  );
}