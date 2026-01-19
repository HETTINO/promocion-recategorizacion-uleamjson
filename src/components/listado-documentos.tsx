import React, { useEffect, useState } from "react";
import "../styles/carga-documentos.css";

interface Documento {
  id: number;
  tipoDoc: string;
  archivo: string;
  comentario?: string;
  fecha: string;
}

const ListadoDocumentos: React.FC = () => {
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [mensaje, setMensaje] = useState("");
  const [editando, setEditando] = useState<Documento | null>(null);

  useEffect(() => {
    const solicitudActiva = localStorage.getItem("solicitudActiva");
    if (!solicitudActiva) return;

    const { id, tipo } = JSON.parse(solicitudActiva);

    const key = tipo === "Promocion" ? "solicitudesPromocion" : "solicitudesRecategorizacion";
    const solicitudes = JSON.parse(localStorage.getItem(key) || "[]");

    const solicitud = solicitudes.find((s: any) => s.id === id);

    if (solicitud && solicitud.documentos) {
      setDocumentos(solicitud.documentos);
    }
  }, []);

  const actualizarLocalStorage = (nuevosDocs: Documento[]) => {
    const solicitudActiva = localStorage.getItem("solicitudActiva");
    if (!solicitudActiva) return;

    const { id, tipo } = JSON.parse(solicitudActiva);
    const key = tipo === "Promocion" ? "solicitudesPromocion" : "solicitudesRecategorizacion";
    const solicitudes = JSON.parse(localStorage.getItem(key) || "[]");

    const index = solicitudes.findIndex((s: any) => s.id === id);
    if (index !== -1) {
      solicitudes[index].documentos = nuevosDocs;
      localStorage.setItem(key, JSON.stringify(solicitudes));
    }
  };

  const eliminarDocumento = (id: number) => {
    const nuevosDocs = documentos.filter((doc) => doc.id !== id);
    setDocumentos(nuevosDocs);
    actualizarLocalStorage(nuevosDocs);
    setMensaje("Documento eliminado correctamente ❌");
  };

  const iniciarEdicion = (doc: Documento) => {
    setEditando(doc);
  };

  const guardarEdicion = () => {
    if (editando) {
      const nuevosDocs = documentos.map((doc) =>
        doc.id === editando.id ? editando : doc
      );
      setDocumentos(nuevosDocs);
      actualizarLocalStorage(nuevosDocs);
      setMensaje("Documento actualizado correctamente ✏️");
      setEditando(null);
    }
  };

  return (
    <div className="upload-container">
      <h2>Documentos cargados</h2>

      {mensaje && <div id="mensajeEnvio">{mensaje}</div>}

      {documentos.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tipo</th>
              <th>Archivo</th>
              <th>Comentario</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {documentos.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.id}</td>
                <td>{doc.tipoDoc}</td>
                <td>{doc.archivo}</td>
                <td>{doc.comentario || "-"}</td>
                <td>{new Date(doc.fecha).toLocaleDateString()}</td>
                <td>
                  <button
                    className="table-button"
                    onClick={() => iniciarEdicion(doc)}
                  >
                    Editar
                  </button>
                  <button
                    className="table-button"
                    onClick={() => eliminarDocumento(doc.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No hay documentos cargados para esta solicitud.</p>
      )}

      {editando && (
        <div className="edit-form">
          <h3>Editar documento #{editando.id}</h3>
          <label>Tipo de documento:</label>
          <input
            type="text"
            value={editando.tipoDoc}
            onChange={(e) =>
              setEditando({ ...editando, tipoDoc: e.target.value })
            }
          />

          <label>Archivo:</label>
          <input
            type="text"
            value={editando.archivo}
            onChange={(e) =>
              setEditando({ ...editando, archivo: e.target.value })
            }
          />

          <label>Comentario:</label>
          <textarea
            value={editando.comentario || ""}
            onChange={(e) =>
              setEditando({ ...editando, comentario: e.target.value })
            }
          ></textarea>

          <div className="edit-actions">
            <button className="table-button" onClick={guardarEdicion}>
              Guardar
            </button>
            <button className="table-button" onClick={() => setEditando(null)}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListadoDocumentos;