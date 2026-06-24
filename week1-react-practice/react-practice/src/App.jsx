import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Button from './components/Button.jsx';
import Card from './components/Card.jsx';
import Form from './components/Form.jsx'; // Explicitly adding the .jsx extension helps Vite find it

export default function App() {
  // State array to handle dynamic rendering of components
  const [cards, setCards] = useState([
    { id: 1, heading: "First Component Card", body: "This is rendered dynamically using React state props." }
  ]);

  const handleAddCard = (title) => {
    if (title.trim() === "") return;
    const newCard = {
      id: Date.now(),
      heading: title,
      body: "Dynamically added component entry item."
    };
    setCards([...cards, newCard]);
  };

  const handleClearCards = () => {
    setCards([]);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f7', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header title="React Reusable Components Practice" />

      <main style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem', flex: '1' }}>
        <Form onSubmit={handleAddCard} />
        <Button label="Clear All Components" onClick={handleClearCards} />

        <div style={{ marginTop: '1.5rem' }}>
          {cards.length === 0 ? (
            <p style={{ color: '#7f8c8d', fontStyle: 'italic' }}>No cards left. Type above to add dynamic elements!</p>
          ) : (
            cards.map((item) => (
              <Card key={item.id} heading={item.heading} body={item.body} />
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}