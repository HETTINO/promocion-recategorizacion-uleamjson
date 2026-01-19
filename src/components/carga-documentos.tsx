import React, { useState } from "react";
import "../styles/carga-documentos.css";

interface Documento {
  id: number;
  tipoDoc: string;
  archivo: string; // nombre del archivo
  comentario?: string;
  fecha: string;
}

const CargaDocumentos: React.FC = () => {
  const [tipoDoc, setTipoDoc] = useState("");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [comentario, setComentario] = useState("");
  const [mensajeEnvio, setMensajeEnvio] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validarFormulario = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!tipoDoc) {
      newErrors.tipoDoc = "Seleccione el tipo de documento.";
    }

    if (!archivo) {
      newErrors.archivo = "Debe cargar un archivo PDF.";
    } else if (archivo.type !== "application/pdf") {
      newErrors.archivo = "El archivo debe ser formato PDF.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validarFormulario()) {
      const solicitudActiva = localStorage.getItem("solicitudActiva");
      if (!solicitudActiva) {
        setMensajeEnvio("⚠️ No hay una solicitud activa para asociar documentos.");
        return;
      }

      const { id, tipo } = JSON.parse(solicitudActiva);

      // Seleccionamos el arreglo correcto según el tipo
      const key = tipo === "Promocion" ? "solicitudesPromocion" : "solicitudesRecategorizacion";
      let solicitudes = JSON.parse(localStorage.getItem(key) || "[]");

      const index = solicitudes.findIndex((s: any) => s.id === id);

      if (index !== -1) {
        const nuevoDoc: Documento = {
          id: Date.now(),
          tipoDoc,
          archivo: archivo ? archivo.name : "",
          comentario,
          fecha: new Date().toISOString(),
        };

        solicitudes[index].documentos = solicitudes[index].documentos || [];
        solicitudes[index].documentos.push(nuevoDoc);

        // Guardar nuevamente en localStorage
        localStorage.setItem(key, JSON.stringify(solicitudes));

        setMensajeEnvio("✅ Documento enviado correctamente.");
        setTipoDoc("");
        setArchivo(null);
        setComentario("");
        setErrors({});
      } else {
        setMensajeEnvio("⚠️ No se encontró la solicitud activa.");
      }
    }
  };

  return (
    <div className="upload-container">
      <h2>Carga de Documentos</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label>Tipo de documento:</label>
        <select value={tipoDoc} onChange={(e) => setTipoDoc(e.target.value)} required>
          <option value="">Seleccione</option>
          <option value="Título académico">Título académico</option>
          <option value="Certificado de cursos">Certificado de cursos</option>
          <option value="Publicación científica">Publicación científica</option>
          <option value="Informe de actividades">Informe de actividades</option>
        </select>
        {errors.tipoDoc && <span className="error">{errors.tipoDoc}</span>}

        <label>Archivo PDF:</label>
        <input type="file" accept=".pdf" onChange={(e) => setArchivo(e.target.files?.[0] || null)} required />
        {errors.archivo && <span className="error">{errors.archivo}</span>}

        <label>Comentario (opcional):</label>
        <textarea
          rows={4}
          placeholder="Observaciones sobre el documento..."
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
        ></textarea>

        <br />
        <a href="/listado-documentos">Ver documentos cargados</a>

        <button type="submit">Enviar documento</button>
      </form>

      {mensajeEnvio && <div id="mensajeEnvio">{mensajeEnvio}</div>}
    </div>
  );
};

export default CargaDocumentos;