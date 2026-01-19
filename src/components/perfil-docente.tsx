import React, { useEffect, useState } from "react";
import "../styles/perfil-docente.css";

interface Perfil {
  nombre: string;
  correo: string;
  facultad: string;
  categoriaActual: string;
}

const PerfilDocente: React.FC = () => {
  const [perfil, setPerfil] = useState<Perfil>({
    nombre: "",
    correo: "",
    facultad: "",
    categoriaActual: "",
  });

  useEffect(() => {
    // Simulación: cargamos perfil desde localStorage
    const data = JSON.parse(localStorage.getItem("perfilDocente") || "null");
    if (data) {
      setPerfil(data);
    } else {
      // Datos iniciales si no hay nada guardado
      const inicial: Perfil = {
        nombre: "Cristina Cedeño",
        correo: "e1350750087@live.uleam.edu.ec",
        facultad: "Ingeniería",
        categoriaActual: "Auxiliar 1",
      };
      setPerfil(inicial);
      localStorage.setItem("perfilDocente", JSON.stringify(inicial));
    }
  }, []);

  return (
    <div className="perfil-container">
      <h2>Mi Perfil</h2>
      <form>
        <label>Nombre completo:</label>
        <input type="text" value={perfil.nombre} disabled />

        <label>Correo institucional:</label>
        <input type="email" value={perfil.correo} disabled />

        <label>Facultad:</label>
        <input type="text" value={perfil.facultad} disabled />

        <label>Categoría actual:</label>
        <input type="text" value={perfil.categoriaActual} disabled />
      </form>
      <br />
      <a href="/panel-docente">← Volver al panel</a>
    </div>
  );
};

export default PerfilDocente;