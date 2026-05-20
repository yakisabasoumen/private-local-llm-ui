# Qwen3:8B Web UI

A modern and lightweight React Web UI for running **Qwen3:8B locally with Ollama**.

This project allows users to interact with the Qwen3 language model through a clean interface with real-time streaming responses, dark/light mode support, and request cancellation.

---

## ✨ Features

- ⚡ Real-time streaming responses
- 🧠 Local AI inference using Ollama
- 🌙 Dark / Light mode

---

## 🛠 Technologies Used

- React
- Bootstrap 5
- Ollama
- Qwen3:8B

---

# 📦 Installation

## 1. Clone the repository

```bash
git clone https://github.com/yourusername/qwen3-webui.git

cd qwen3-webui
```

---

## 2. Install dependencies

```bash
npm install
```

---

## 3. Install Ollama

Download and install Ollama from:

👉 https://ollama.com/download

---

## 4. Pull the Qwen3:8B model

```bash
ollama pull qwen3:8b
```

---

## 5. Start Ollama

```bash
$env:OLLAMA_HOST="0.0.0.0:11434"
$env:OLLAMA_ORIGINS="*"
ollama serve
```

By default, Ollama runs on:

```text
http://localhost:11434
```

---

## 6. Start the React application

```bash
npm start
```

---

# 🔌 Connecting React to Ollama API

The frontend communicates directly with the local Ollama API using the `fetch()` API.

The application sends a POST request to:

```text
http://localhost:11434/api/generate
```

Example request:

```javascript
const res = await fetch('http://localhost:11434/api/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'qwen3:8b',
    prompt: input,
    stream: true,
  }),
});
```

---

# ⚡ Streaming Responses

Ollama streams responses token-by-token in JSON format.

Example streamed chunk:

```json
{
  "response": "Hello",
  "done": false
}
```

The application reads streamed chunks using:

```javascript
const reader = res.body.getReader();
```

Each token is decoded and appended dynamically to the UI in real time.

---

# 📁 Project Structure

```bash
src/
│
├── components/
│   ├── Header.jsx
│   ├── Form.jsx
│   └── ResponseDisplay.jsx
│
├── App.jsx
├── index.js
└── styles.css
```

---

# 🧠 How It Works

1. The user enters a prompt
2. React sends the prompt to Ollama
3. Ollama generates streamed tokens
4. The frontend reads the stream progressively
5. The UI updates live while the model generates text
6. Users can stop generation at any time

---

# 🎨 UI Features

- Responsive Bootstrap layout
- Dynamic dark/light theme
- Real-time response rendering
- Clean minimal design

---

# 📸 Screenshot

<img src="./assets/screenshot.png" alt="Qwen3 Web UI Screenshot" width="100%">

---

# 🔥 Future Improvements

- Chat history
- Markdown rendering
- Syntax highlighting
- Multi-model selector
- Conversation memory
- Docker support
- Mobile optimization

---

# 📜 License

MIT License

---

# 👨‍💻 Author

Built with React + Ollama + Qwen3:8B.