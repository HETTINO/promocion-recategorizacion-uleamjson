import React, { useEffect, useState } from "react";
import "../styles/panel-docente.css";
import logoUleamHorizontal from "../assets/images/LOGO-ULEAM-HORIZONTAL.png";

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
  // Campos adicionales según tipo
  nombre?: string;
  cedula?: string;
  facultad?: string;
  categoriaActual?: string;
  categoriaAspirada?: string;
  dedicacion?: string;
  fechaIngreso?: string;
  observaciones?: string;
  tiempoCategoria?: number;
  justificacion?: string;
  documentos?: Documento[];
}

const PanelDocente: React.FC = () => {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [error, setError] = useState("");
  const [seleccionada, setSeleccionada] = useState<Solicitud | null>(null);

  useEffect(() => {
    try {
      const dataPromocion = JSON.parse(localStorage.getItem("solicitudesPromocion") || "[]");
      const dataRecategorizacion = JSON.parse(localStorage.getItem("solicitudesRecategorizacion") || "[]");

      // Normalizamos para que todas tengan estado y fecha
      const todas: Solicitud[] = [
        ...dataPromocion.map((s: any) => ({
          ...s,
          tipo: "Promoción",
          estado: s.estado || "Pendiente",
          fecha: s.fechaIngreso || "—",
        })),
        ...dataRecategorizacion.map((s: any) => ({
          ...s,
          tipo: "Recategorización",
          estado: s.estado || "Pendiente",
          fecha: "—",
        })),
      ];

      setSolicitudes(todas);
    } catch {
      setError("Error al cargar solicitudes.");
    }
  }, []);

  const verSolicitud = (id: number, tipo: string) => {
    const key = tipo === "Promoción" ? "solicitudesPromocion" : "solicitudesRecategorizacion";
    const solicitudes = JSON.parse(localStorage.getItem(key) || "[]");
    const solicitud = solicitudes.find((s: any) => s.id === id);
    if (solicitud) setSeleccionada({ ...solicitud, tipo });
  };

  return (
    <div>
      <header>
        <div className="header-wrapper">
          <img src={logoUleamHorizontal} alt="Logo ULEAM" className="logo-header" />
          <div className="header-content">
            <h1>Bienvenido, Docente ULEAM</h1>
            <nav>
              <a href="/tipo-solicitudes">Nueva Solicitud</a>
              <a href="/notificaciones">Notificaciones</a>
              <a href="/perfil-docente">Perfil</a>
              <a href="/historial-solicitudes">Historial Solicitudes</a>
              <a href="/">Cerrar sesión</a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <h2>Mis Solicitudes</h2>
        {error && <div className="error">{error}</div>}
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {solicitudes.length > 0 ? (
              solicitudes.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.tipo}</td>
                  <td>{s.estado}</td>
                  <td>{s.fecha}</td>
                  <td>
                    <button className="table-button" onClick={() => verSolicitud(s.id, s.tipo)}>Ver</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5}>No hay solicitudes registradas.</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Modal de detalles */}
        {seleccionada && (
          <div className="modal">
            <h3>Detalles de la solicitud #{seleccionada.id}</h3>
            <p><strong>Tipo:</strong> {seleccionada.tipo}</p>
            <p><strong>Estado:</strong> {seleccionada.estado}</p>
            <p><strong>Fecha:</strong> {seleccionada.fecha}</p>
            <p><strong>Nombre:</strong> {seleccionada.nombre}</p>
            <p><strong>Cédula:</strong> {seleccionada.cedula}</p>
            <p><strong>Facultad:</strong> {seleccionada.facultad}</p>
            <p><strong>Categoría actual:</strong> {seleccionada.categoriaActual}</p>

            {seleccionada.tipo === "Promoción" && (
              <>
                <p><strong>Categoría aspirada:</strong> {seleccionada.categoriaAspirada}</p>
                <p><strong>Dedicación:</strong> {seleccionada.dedicacion}</p>
                <p><strong>Fecha ingreso:</strong> {seleccionada.fechaIngreso}</p>
                <p><strong>Observaciones:</strong> {seleccionada.observaciones}</p>
              </>
            )}

            {seleccionada.tipo === "Recategorización" && (
              <>
                <p><strong>Tiempo en categoría:</strong> {seleccionada.tiempoCategoria} años</p>
                <p><strong>Justificación:</strong> {seleccionada.justificacion}</p>
              </>
            )}

            <h4>Documentos asociados:</h4>
            {seleccionada.documentos && seleccionada.documentos.length > 0 ? (
              <ul>
                {seleccionada.documentos.map((doc) => (
                  <li key={doc.id}>
                    📄 {doc.tipoDoc} — {doc.archivo} ({new Date(doc.fecha).toLocaleDateString()})
                  </li>
                ))}
              </ul>
            ) : (
              <p>Sin documentos cargados.</p>
            )}

            <button onClick={() => setSeleccionada(null)}>Cerrar</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default PanelDocente;