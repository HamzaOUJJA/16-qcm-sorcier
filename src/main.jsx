import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Assurez-vous que ce chemin est correct
import './index.css' // Importez votre CSS contenant les directives Tailwind

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)