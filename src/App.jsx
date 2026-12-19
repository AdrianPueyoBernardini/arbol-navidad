import { useState } from 'react'
import './App.css'
import Arbol from './componentes/Arbol'
import Tronco from './componentes/Tronco'
import Maceta from './componentes/Maceta'

function App() {
  // Aquí guardo si las luces están encendidas o no.
  // Lo he puesto en App porque el botón está aquí y el árbol lo necesita.
  const [encendido, setEncendido] = useState(false)

  return (
    <main className="postal">
      <h1>¡Feliz Navidad 2026!</h1>

      {/* He separado el dibujo en tres componentes: árbol, tronco y maceta */}
      <div className="lienzo">
        <Arbol encendido={encendido} />
        <Tronco />
        <Maceta />
      </div>

      {/* Con este botón enciendo y apago las luces cambiando el estado */}
      <button onClick={() => setEncendido(!encendido)} aria-pressed={encendido}>
        Magia
      </button>
    </main>
  )
}

export default App
