import { useState } from 'react'
import './App.css'
import Arbol from './componentes/Arbol'
import Tronco from './componentes/Tronco'
import Maceta from './componentes/Maceta'

function App() {
  const [encendido, setEncendido] = useState(true)

  return (
    <main className="postal">
      <h1>Feliz Navidad 2023!</h1>
      <Arbol encendido={encendido} />
      <Tronco />
      <Maceta />
      <button onClick={() => setEncendido(!encendido)} aria-pressed={encendido}>
        Magia
      </button>
    </main>
  )
}

export default App
