import { useEffect, useState } from 'react'
import './App.css'
import DisplayDecider from "./components/DisplayDecider.tsx";

function App() {
  const [message, setMessage] = useState('Connecting....')

  useEffect(() => {
    fetch('/api/theTest'
  ).then(response => response.text()).then(data => setMessage(data)).catch(() => setMessage('Backend connection failed.'))
  }, [])
  return (
      <div>
        <h1> Terminal Commands For Files </h1>
        <DisplayDecider></DisplayDecider>
      </div>
  )
}

export default App
