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

interface Notificacion {
  id: number;
  mensaje: string;
  fecha: string;
  leida: boolean;
}

const PanelRevisor: React.FC = () => {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [seleccionada, setSeleccionada] = useState<Solicitud | null>(null);
  const [comentario, setComentario] = useState("");
  const [filtroFacultad, setFiltroFacultad] = useState("");

  useEffect(() => {
    const dataPromocion = JSON.parse(localStorage.getItem("solicitudesPromocion") || "[]");
    const dataRecategorizacion = JSON.parse(localStorage.getItem("solicitudesRecategorizacion") || "[]");

    const todas: Solicitud[] = [
      ...dataPromocion.map((s: any) => ({ ...s, tipo: "Promoción" })),
      ...dataRecategorizacion.map((s: any) => ({ ...s, tipo: "Recategorización" })),
    ];

    setSolicitudes(todas);
  }, []);

  const resolverSolicitud = (estado: "Aprobado" | "Rechazado") => {
    if (!seleccionada) return;

    // 1. Actualizar estado en la solicitud del docente
    const keyDocente = seleccionada.tipo === "Promoción" ? "solicitudesPromocion" : "solicitudesRecategorizacion";
    let solicitudesDocente = JSON.parse(localStorage.getItem(keyDocente) || "[]");
    solicitudesDocente = solicitudesDocente.map((s: any) =>
      s.id === seleccionada.id ? { ...s, estado } : s
    );
    localStorage.setItem(keyDocente, JSON.stringify(solicitudesDocente));

    // 2. Eliminar de pendientes del revisor
    let pendientes = JSON.parse(localStorage.getItem("solicitudesPendientesRevisor") || "[]");
    pendientes = pendientes.filter((s: any) => s.id !== seleccionada.id);
    localStorage.setItem("solicitudesPendientesRevisor", JSON.stringify(pendientes));

    // 3. Guardar en historial del revisor
    const historial = JSON.parse(localStorage.getItem("historialSolicitudesRevisor") || "[]");
    historial.push({ ...seleccionada, estado, fecha: new Date().toISOString() });
    localStorage.setItem("historialSolicitudesRevisor", JSON.stringify(historial));

    // 4. Notificación al docente
    const notificaciones = JSON.parse(localStorage.getItem("notificaciones") || "[]");
    notificaciones.push({
      id: Date.now(),
      mensaje: `Su solicitud de ${seleccionada.tipo} fue ${estado}.`,
      fecha: new Date().toISOString(),
      leida: false
    });
    localStorage.setItem("notificaciones", JSON.stringify(notificaciones));

    // 5. Reset en la UI
    setSolicitudes(pendientes);
    setSeleccionada(null);
    setComentario("");
  };

  const solicitudesFiltradas = filtroFacultad
    ? solicitudes.filter((s) => s.facultad === filtroFacultad)
    : solicitudes;

  return (
    <div className="panel-revisor">
      {/* Encabezado institucional */}
      <header>
        <h1>Panel del Revisor Académico</h1>
        <nav>
          <a href="/historial-solicitudes-revisor">Historial de revisiones</a>
          <a href="/">Cerrar sesión</a>
        </nav>
      </header>

      <main>
        <h2>Solicitudes pendientes</h2>
        
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Docente</th>
              <th>Tipo</th>
              <th>Facultad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {solicitudesFiltradas.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.nombre}</td>
                <td>{s.tipo}</td>
                <td>{s.facultad}</td>
                <td>
                  <button onClick={() => setSeleccionada(s)}>Revisar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Modal de revisión */}
        {seleccionada && (
          <div className="modal">
            <h3>Revisión de solicitud #{seleccionada.id}</h3>
            <p><strong>Nombre:</strong> {seleccionada.nombre}</p>
            <p><strong>Cédula:</strong> {seleccionada.cedula}</p>
            <p><strong>Facultad:</strong> {seleccionada.facultad}</p>
            <p><strong>Categoría actual:</strong> {seleccionada.categoriaActual}</p>

            {seleccionada.tipo === "Promoción" && (
              <>
                <p><strong>Categoría aspirada:</strong> {seleccionada.categoriaAspirada}</p>
                <p><strong>Dedicación:</strong> {seleccionada.dedicacion}</p>
              </>
            )}

            {seleccionada.tipo === "Recategorización" && (
              <>
                <p><strong>Tiempo en categoría:</strong> {seleccionada.tiempoCategoria} años</p>
                <p><strong>Justificación:</strong> {seleccionada.justificacion}</p>
              </>
            )}

            <h4>Documentos:</h4>
            <ul>
              {seleccionada.documentos.map((doc) => (
                <li key={doc.id}>📄 {doc.tipoDoc} — {doc.archivo}</li>
              ))}
            </ul>

            <label>Comentario/Observación:</label>
            <textarea value={comentario} onChange={(e) => setComentario(e.target.value)} />

            <div className="acciones">
              <button onClick={() => resolverSolicitud("Aprobado")}>Aprobar</button>
              <button onClick={() => resolverSolicitud("Rechazado")}>Rechazar</button>
              <button onClick={() => setSeleccionada(null)}>Cancelar</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PanelRevisor;