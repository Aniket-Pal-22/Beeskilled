import React from 'react';

export default function Button(props) {
  return (
    <button 
      onClick={props.onClick} 
      style={{ padding: '0.5rem 1rem', backgroundColor: '#1abc9c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', margin: '5px' }}
    >
      {props.label}
    </button>
  );
}