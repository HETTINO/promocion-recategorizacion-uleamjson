import React, { useEffect, useState } from "react";
import "../styles/historial-solicitudes.css";

interface Documento {
  id: number;
  tipoDoc: string;
  archivo: string;
  comentario?: string;
  fecha: string;
}

interface SolicitudHistorial {
  id: number;
  tipo: string;
  estado: "Pendiente" | "Aprobado" | "Rechazado";
  fechaResolucion: string;
  documentos: Documento[];
  resolucion: string;
}

const HistorialSolicitudes: React.FC = () => {
  const [solicitudes, setSolicitudes] = useState<SolicitudHistorial[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const dataPromocion = JSON.parse(localStorage.getItem("solicitudesPromocion") || "[]");
      const dataRecategorizacion = JSON.parse(localStorage.getItem("solicitudesRecategorizacion") || "[]");

      const historial: SolicitudHistorial[] = [
        ...dataPromocion.map((s: any) => ({
          id: s.id,
          tipo: "Promoción",
          estado: "Pendiente", // aquí podrías usar un campo real si lo tienes
          fechaResolucion: s.fechaIngreso || "—",
          documentos: s.documentos || [],
          resolucion: "En revisión",
        })),
        ...dataRecategorizacion.map((s: any) => ({
          id: s.id,
          tipo: "Recategorización",
          estado: "Pendiente",
          fechaResolucion: Date.now() ? new Date().toISOString().split("T")[0] : "—",
          documentos: s.documentos || [],
          resolucion: "En revisión",
        })),
      ];

      setSolicitudes(historial);
    } catch {
      setError("Error al cargar historial de solicitudes.");
    }
  }, []);

  return (
    <div>
      <header>
        <h1>Historial de Solicitudes</h1>
        <nav>
          <a href="/panel-docente">Panel principal</a>
          <a href="/">Cerrar sesión</a>
        </nav>
      </header>

      <main>
        <h2>Solicitudes anteriores</h2>
        {error && <div className="error">{error}</div>}
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th>Fecha resolución</th>
              <th>Documentos</th>
              <th>Resolución</th>
            </tr>
          </thead>
          <tbody>
            {solicitudes.length > 0 ? (
              solicitudes.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.tipo}</td>
                  <td>{s.estado}</td>
                  <td>{s.fechaResolucion}</td>
                  <td>
                    {s.documentos.length > 0 ? (
                      s.documentos.map((doc: Documento, i: number) => (
                        <span key={doc.id}>
                          {doc.archivo}{i < s.documentos.length - 1 ? ", " : ""}
                        </span>
                      ))
                    ) : (
                      "Sin documentos"
                    )}
                  </td>
                  <td>{s.resolucion}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>No hay solicitudes registradas.</td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default HistorialSolicitudes;