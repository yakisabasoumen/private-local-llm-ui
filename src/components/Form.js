import React from 'react';

function Form({ input, setInput, handleSubmit, loading, setLoading, stopGeneration, darkMode }) {
  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-3">
        <label htmlFor="question" className="form-label">Pregunta:</label>
        <textarea
          id="question"
          className={`form-control ${darkMode ? 'bg-dark text-light border-secondary' : ''}`} 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu pregunta aquí..."
          rows="4"
          required
        />
      </div>
      <div className="d-flex justify-content-center align-items-center h-100 gap-2">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? '🤖 Pensando... ' : 'Preguntar a Qwen'}
        </button>
        {loading && <button className="btn btn-primary" onClick={stopGeneration} >
          ❌ Detener
        </button>}
      </div>
    </form>
  );
}

export default Form;