import React from "react";
import "../styles/tipo-solicitudes.css"; 
import { Link } from "react-router-dom";

const TipoSolicitud: React.FC = () => {
  return (
    <div className="tipo-solicitud-page">
      <div className="container">
        <h2>Seleccione el tipo de solicitud</h2>
        <Link to="/formulario-solicitud-promocion" className="boton">
          Solicitud de Promoción Docente
        </Link>
        <Link to="/formulario-solicitud-recategorizacion" className="boton">
          Solicitud de Recategorización Docente
        </Link>
      </div>
    </div>
  );
};

export default TipoSolicitud;
