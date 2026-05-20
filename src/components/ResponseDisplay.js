import React, { useEffect, useState } from 'react';

function ResponseDisplay({ response, darkMode, loading }) {
  const [dots, setDots] = useState('.');
  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev.length >= 3) return '.';
        return prev + '.';
      });
    }, 500);

    return () => clearInterval(interval);
  }, [loading]);

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-primary text-white">
        <h2 className="mb-0">Respuesta:</h2>
      </div>
      <div className={`card-body ${darkMode ? 'bg-dark text-black border-secondary' : ''} `}>
        <pre className="bg-light p-3 rounded text-wrap text-break">
          {response || (loading ? `Esperando respuesta${dots}` : 'Esperando respuesta...')}        
        </pre>
      </div>
    </div>
  );
}

export default ResponseDisplay;