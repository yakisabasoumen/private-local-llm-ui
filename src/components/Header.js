import React from 'react';

function Header({ darkMode, setDarkMode }) {
  return (
    <header className="mb-4 text-center">
      <h1 className="display-4">Qwen3:8B Web App</h1>
      <p className="lead text-muted">Preguntale a Qwen3:8B</p>
    </header>
  );
}

export default Header;