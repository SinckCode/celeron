import React from 'react'
import "./styles.scss";

function Home() {

  const crear = () => {
    alert("Crear registro");
  };

  const actualizar = () => {
    alert("Actualizar registro");
  };

  const eliminar = () => {
    alert("Eliminar registro");
  };

  return (
    <div className="home">
        <h1>Welcome to the Home Page!</h1>
        <p>This is a simple home page after login.</p>

        <button onClick={crear}>Crear</button>
        <button onClick={actualizar}>Actualizar</button>
        <button onClick={eliminar}>Eliminar</button>
    </div>
  )
}

export default Home
