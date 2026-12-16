function Maceta() {
  return (
    <div className="maceta" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => <span key={i} />)}
    </div>
  )
}

export default Maceta