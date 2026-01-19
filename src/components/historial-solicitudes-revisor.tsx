import React, { useEffect, useState } from "react";
import "../styles/panel-revisor.css";

interface Documento {
  id: number;
  tipoDoc: string;
  archivo: string;
  comentario?: string;
  fecha: string;
}

interface Solicitud {
  id: number;
  tipo: "Promoción" | "Recategorización";
  estado: "Pendiente" | "Aprobado" | "Rechazado";
  fecha: string;
  nombre: string;
  cedula: string;
  facultad: string;
  categoriaActual: string;
  categoriaAspirada?: string;
  dedicacion?: string;
  fechaIngreso?: string;
  observaciones?: string;
  tiempoCategoria?: number;
  justificacion?: string;
  documentos: Documento[];
}

const HistorialRevisor: React.FC = () => {
  const [historial, setHistorial] = useState<Solicitud[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("historialSolicitudesRevisor") || "[]");
    setHistorial(data);
  }, []);

  return (
    <div className="panel-revisor">
      <header>
        <h1>Historial de Revisiones</h1>
        <nav>
          <a href="/panel-revisor">← Volver al Panel del Revisor</a>
          <a href="/">Cerrar sesión</a>
        </nav>
      </header>

      <main>
        <h2>Solicitudes revisadas</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Docente</th>
              <th>Tipo</th>
              <th>Facultad</th>
              <th>Estado</th>
              <th>Fecha revisión</th>
            </tr>
          </thead>
          <tbody>
            {historial.length > 0 ? (
              historial.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.nombre}</td>
                  <td>{s.tipo}</td>
                  <td>{s.facultad}</td>
                  <td>{s.estado}</td>
                  <td>{new Date(s.fecha).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>No hay solicitudes revisadas aún.</td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default HistorialRevisor;