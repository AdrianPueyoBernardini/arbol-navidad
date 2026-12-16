function Arbol({ encendido }) {
  const posicionesLuces = [
    [0],
    [1],
    [0, 2],
    [1, 3],
    [0, 2, 4],
    [1, 3, 5],
  ]

  return (
    <div className="arbol" aria-label="Árbol de Navidad">
      {[1, 2, 3, 4, 5, 6].map((cantidad, fila) => (
        <div className="fila" key={fila}>
          {Array.from({ length: cantidad }, (_, columna) => (
            <div className="rama" key={columna}>
              {posicionesLuces[fila].includes(columna) && (
                <span className={encendido ? 'luz encendida' : 'luz'} />
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default Arbol