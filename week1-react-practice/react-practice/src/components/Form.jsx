import React, { useState } from 'react';

export default function Form(props) {
  const [inputText, setInputText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    props.onSubmit(inputText); 
    setInputText(""); 
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '1.5rem 0', display: 'flex', gap: '10px' }}>
      <input 
        type="text" 
        value={inputText} 
        onChange={(e) => setInputText(e.target.value)} 
        placeholder="Type a new card title..." 
        style={{ padding: '0.5rem', flex: '1', border: '1px solid #ccc', borderRadius: '4px' }}
      />
      <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#2c3e50', color: 'white', border: 'none', borderRadius: '4px' }}>
        Add Card
      </button>
    </form>
  );
}