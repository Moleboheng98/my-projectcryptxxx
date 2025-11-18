// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'   // ✅ ensures Tailwind loads

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
