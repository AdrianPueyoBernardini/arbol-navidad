function Tronco() {
  // El tronco lo he hecho con 4 filas de 2 casillas marrones.
  // Le pongo aria-hidden porque es solo decoración.
  return (
    <div className="tronco" aria-hidden="true">
      {Array.from({ length: 4 }, (_, fila) => (
        <div className="fila" key={fila}>
          <span className="pixel" />
          <span className="pixel" />
        </div>
      ))}
    </div>
  )
}

export default Tronco
