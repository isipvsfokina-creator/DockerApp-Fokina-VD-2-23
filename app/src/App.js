import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '60px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Счетчик кликов</h1>
      <p>React-приложение</p>
      <h2 style={{ fontSize: '48px', margin: '20px 0' }}>{count}</h2>
      <button 
        onClick={() => setCount(count + 1)} 
        style={{ padding: '10px 25px', fontSize: '16px', cursor: 'pointer',border: 'none', borderRadius: '10px', 
        backgroundColor: '#4c7aaf', color: 'white', fontWeight: 'bold'}}
      >
        +1
      </button>
      <button 
        onClick={() => setCount(0)} 
        style={{ marginLeft: '10px', padding: '10px 20px', fontSize: '16px', cursor: 'pointer', border: 'none', borderRadius: '10px', 
        backgroundColor: '#af564c', color: 'white', fontWeight: 'bold' }}
      >
        Сбросить
      </button>
    </div>
  );
}

export default App;