function Maceta() {
  // La maceta son 2 filas de 4 casillas negras. Uso Array.from
  // para no tener que escribir cada casilla a mano.
  return (
    <div className="maceta" aria-hidden="true">
      {Array.from({ length: 2 }, (_, fila) => (
        <div className="fila" key={fila}>
          {Array.from({ length: 4 }, (_, i) => <span className="pixel" key={i} />)}
        </div>
      ))}
    </div>
  )
}

export default Maceta
