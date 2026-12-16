function Tronco() {
  //Aquí pongo el tronco con un simple array de 8 elementos, que se renderizan como 8 <span>
  return (
    <div className="tronco" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => <span key={i} />)}
    </div>
  )
}

export default Tronco