import React, { useEffect, useState } from "react";
import "../styles/panel-aprobacion.css";

interface Documento {
  id: number;
  tipoDoc: string;
  archivo: string;
  fecha: string;
}

interface Solicitud {
  id: number;
  tipo: "Promoción" | "Recategorización";
  estado: string;
  nombre: string;
  facultad: string;
  categoriaActual: string;
  categoriaAspirada?: string;
  documentos: Documento[];
  observacionRevisor?: string;
}

const PanelAprobacionFinal: React.FC = () => {
  const [solicitud, setSolicitud] = useState<Solicitud | null>(null);
  const [resolucion, setResolucion] = useState("");

  useEffect(() => {
    // Simulación: cargamos la primera solicitud pendiente de aprobación final
    const data = JSON.parse(localStorage.getItem("solicitudesPendientesFinal") || "[]");
    if (data.length > 0) setSolicitud(data[0]);
  }, []);

  const guardarResolucion = (estado: string) => {
    if (!solicitud) return;

    // Guardar en historial institucional
    const historial = JSON.parse(localStorage.getItem("historialInstitucional") || "[]");
    historial.push({
      ...solicitud,
      estado,
      resolucion,
      fecha: new Date().toISOString(),
    });
    localStorage.setItem("historialInstitucional", JSON.stringify(historial));

    // Generar notificación al docente
    const notificaciones = JSON.parse(localStorage.getItem("notificaciones") || "[]");
    notificaciones.push({
      id: Date.now(),
      mensaje: `Su solicitud de ${solicitud.tipo} fue ${estado}. ${resolucion}`,
      fecha: new Date().toISOString(),
      leida: false,
    });
    localStorage.setItem("notificaciones", JSON.stringify(notificaciones));

    // Eliminar de pendientes
    let pendientes = JSON.parse(localStorage.getItem("solicitudesPendientesFinal") || "[]");
    pendientes = pendientes.filter((s: any) => s.id !== solicitud.id);
    localStorage.setItem("solicitudesPendientesFinal", JSON.stringify(pendientes));

    setSolicitud(null);
    setResolucion("");
  };

  return (
    <div className="panel-aprobacion">
      <header>
        <h1>Panel de Aprobación Final</h1>
        <nav>
          <a href="/panel-aprobacion">Solicitudes</a>
          <a href="/historial-institucional">Historial institucional</a>
          <a href="/">Cerrar sesión</a>
        </nav>
      </header>

      <main>
        {solicitud ? (
          <>
            <section id="resumen">
              <h2>Resumen de la Solicitud</h2>
              <p><strong>ID:</strong> {solicitud.id}</p>
              <p><strong>Docente:</strong> {solicitud.nombre}</p>
              <p><strong>Tipo:</strong> {solicitud.tipo}</p>
              <p><strong>Categoría actual:</strong> {solicitud.categoriaActual}</p>
              {solicitud.tipo === "Promoción" && (
                <p><strong>Categoría solicitada:</strong> {solicitud.categoriaAspirada}</p>
              )}
            </section>

            <section id="documentos">
              <h2>Documentos Adjuntos</h2>
              <ul>
                {solicitud.documentos.map((doc) => (
                  <li key={doc.id}>📄 {doc.tipoDoc} — {doc.archivo}</li>
                ))}
              </ul>
            </section>

            <section id="observaciones">
              <h2>Observaciones del Revisor</h2>
              <p>{solicitud.observacionRevisor || "Sin observaciones"}</p>
            </section>

            <section id="acciones">
              <h2>Decisión Final</h2>
              <textarea
                id="resolucion"
                rows={4}
                placeholder="Escriba la resolución o comentario final..."
                value={resolucion}
                onChange={(e) => setResolucion(e.target.value)}
              />
              <div className="botones">
                <button onClick={() => guardarResolucion("Aprobado")}>Aprobar</button>
                <button onClick={() => guardarResolucion("Rechazado")}>Rechazar</button>
                <button onClick={() => guardarResolucion("Pendiente de información")}>
                  Solicitar más información
                </button>
              </div>
            </section>
          </>
        ) : (
          <p>No hay solicitudes pendientes de aprobación final.</p>
        )}
      </main>
    </div>
  );
};

export default PanelAprobacionFinal;