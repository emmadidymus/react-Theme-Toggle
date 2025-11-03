import React, { useState } from 'react';

function App() {
  const [dark, setDark] = useState(false);

  const themeStyle = {
    background: dark ? '#222' : '#fff',
    color: dark ? '#fff' : '#000',
    minHeight: '100vh',
    padding: '30px',
    transition: '0.3s',
  };

  return (
    <div style={themeStyle}>
      <h2>Theme Toggle 🌗</h2>
      <button onClick={() => setDark(!dark)} style={{ padding: '10px 20px' }}>
        Switch to {dark ? 'Light' : 'Dark'} Mode
      </button>
      <p style={{ marginTop: '20px' }}>
        The theme updates the entire layout instantly.
      </p>
    </div>
  );
}

export default App;
