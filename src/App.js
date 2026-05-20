import React, { useState, useRef } from 'react';
import Header from './components/Header';
import Form from './components/Form';
import ResponseDisplay from './components/ResponseDisplay';

function App() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const controllerRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setResponse('');
    setLoading(true);

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const res = await fetch('http://192.168.1.71:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: 'qwen3:8b',
          prompt: input,
          stream: true,
        }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');

      let buffer = '';
      let fullText = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop(); // guardar incompleto

        for (const line of lines) {
          const trimmed = line.trim();

          if (!trimmed) continue;
          if (!trimmed.startsWith('{')) continue; // 🔥 clave

          try {
            const json = JSON.parse(trimmed);

            if (typeof json.response === 'string') {
              fullText += json.response;
              setResponse(fullText);
            }

            // si Ollama indica done
            if (json.done) {
              break;
            }

          } catch (e) {
            // ignorar líneas corruptas silenciosamente
          }
        }
      }

    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error(err);
        setResponse('Error: ' + err.message);
      }
    }

    setLoading(false);
  };

  const stopGeneration = () => {
    controllerRef.current?.abort();
    setLoading(false);
  };

  // return (
  //   <div className={`container mt-5 min-vh-100 py-4 ${darkMode ? 'bg-dark text-light' : ''}`}>
  //     <div className="d-flex justify-content-end mb-3">
  //       <button
  //         className={`btn ${darkMode ? 'btn-light' : 'btn-dark'}`}
  //         onClick={() => setDarkMode(!darkMode)}
  //       >
  //         {darkMode ? '☀️ Modo claro' : '🌙 Modo oscuro'}
  //       </button>
  //     </div>

  //     <Header />
  //     <Form
  //       input={input}
  //       setInput={setInput}
  //       handleSubmit={handleSubmit}
  //       loading={loading}
  //       setLoading={setLoading}
  //       stopGeneration={stopGeneration}
  //     />
  //     <ResponseDisplay response={response} />
  //   </div>
  // );
  return (
    <div className={darkMode ? 'bg-dark text-light min-vh-100' : 'min-vh-100'}>
      <div className="container py-4">
        <Header />
        <div className="d-flex justify-content-end mb-3">
          <button
            className={`btn ${darkMode ? 'btn-light' : 'btn-dark'}`}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀️ Modo claro' : '🌙 Modo oscuro'}
          </button>
        </div>
        <Form
          input={input}
          setInput={setInput}
          handleSubmit={handleSubmit}
          loading={loading}
          setLoading={setLoading}
          stopGeneration={stopGeneration}
          darkMode={darkMode}
        />

        <ResponseDisplay response={response} darkMode={darkMode} loading={loading} />
      </div>
    </div>
  );
}

export default App;