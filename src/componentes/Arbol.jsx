import { useEffect, useState } from 'react'

// He puesto aquí los colores de las luces. Así, si quiero cambiar alguno,
// solo tengo que tocar este array y ya está.
const colores = ['#ff4d4d', '#ffd93d', '#4da6ff', '#ff7ae0', '#ffffff']

// En cada fila del árbol indico en qué casillas va una luz.
// Lo he hecho alternando posiciones para que queden en zigzag.
const posicionesLuces = [
  [0],
  [1],
  [0, 2],
  [1, 3],
  [0, 2, 4],
  [1, 3, 5],
]

function Arbol({ encendido }) {
  // Esto lo uso como un "contador de pasos". Cada vez que sube,
  // las luces se mueven un color hacia delante.
  const [paso, setPaso] = useState(0)

  // Mientras las luces estén encendidas, sumo 1 al paso cada medio segundo.
  // Si se apagan, paro el intervalo para que no siga funcionando por detrás.
  useEffect(() => {
    if (!encendido) return
    const intervalo = setInterval(() => setPaso((p) => p + 1), 500)
    return () => clearInterval(intervalo)
  }, [encendido])

  // Voy contando las luces según las pinto, para que cada una tenga su número.
  let numeroLuz = 0

  return (
    <div className="arbol" aria-label="Árbol de Navidad">
      {/* El árbol tiene 6 filas y cada fila tiene una casilla más que la anterior */}
      {[1, 2, 3, 4, 5, 6].map((cantidad, fila) => (
        <div className="fila" key={fila}>
          {Array.from({ length: cantidad }, (_, columna) => {
            const tieneLuz = posicionesLuces[fila].includes(columna)

            // El truco de los colores: uso el resto (%) para ir dando vueltas
            // al array de colores. Al sumarle el paso, cada luz va cambiando
            // al siguiente color y parece que las luces "corren".
            const color = tieneLuz ? colores[(numeroLuz++ + paso) % colores.length] : null

            return (
              <div className="pixel rama" key={columna}>
                {tieneLuz && (
                  <span
                    className={encendido ? 'luz encendida' : 'luz'}
                    style={{ '--color-luz': color }}
                  />
                )}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default Arbol
