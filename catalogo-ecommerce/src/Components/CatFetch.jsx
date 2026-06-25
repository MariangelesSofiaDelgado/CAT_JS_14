import { useEffect, useState } from "react";

function CatalogoFetch() {
  const [cat, setCat] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);


useEffect(() => {
    const controlador = new AbortController();
 
    fetch('https://api.thecatapi.com/v1/images/search?limit=10', {
    })
      .then((respuesta) => {
        // Fetch NO rechaza la promesa ante errores HTTP (404, 500)
        // hay que verificarlo manualmente con response.ok
        if (!respuesta.ok) {
          throw new Error('Error HTTP: ' + respuesta.status);
        }
        return respuesta.json();
      })
      .then((datos) => {
        setCat(datos);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
 
    // Limpieza: cancela la peticion si el componente se desmonta
    return () => controlador.abort();
  }, []);
 
  if (cargando) return <p>Cargando imagenes (Fetch)...</p>;
  if (error) return <p>Error: {error}</p>;
 
  return (
    <div>
      <h2>CatCat</h2>
      <ul>
        {cat.slice(0, 5).map((p) => (
          <li key={p.id} style={{listStyle:"none"}}>
            <br />
            <br />
            <img src={p.url} width={200} height={200}></img>
            <p><b>Dimensiones: {p.width}-{p.height}</b></p>
          </li>
        ))}
      </ul>
    </div>
  );
}
 
export default CatalogoFetch;
