import React, { useState } from "react";
import "../styles/formulario-solicitud-promocion.css";

interface Documento {
  id: number;
  tipoDoc: string;
  archivo: string;
  comentario?: string;
  fecha: string;
}

interface SolicitudPromocion {
  id: number;
  nombre: string;
  cedula: string;
  facultad: string;
  categoriaActual: string;
  categoriaAspirada: string;
  dedicacion: string;
  fechaIngreso: string;
  observaciones?: string;
  documentos: Documento[]; // 👈 nuevo campo
}

const FormularioPromocion: React.FC = () => {
  const [formData, setFormData] = useState<Omit<SolicitudPromocion, "id" | "documentos">>({
    nombre: "",
    cedula: "",
    facultad: "",
    categoriaActual: "",
    categoriaAspirada: "",
    dedicacion: "",
    fechaIngreso: "",
    observaciones: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mensajeExito, setMensajeExito] = useState("");

  const validarFormulario = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es obligatorio.";
    if (!formData.cedula.trim() || !/^[0-2][0-9]{9}$/.test(formData.cedula))
      newErrors.cedula = "Ingrese una cédula válida de 10 dígitos.";
    if (!formData.facultad.trim()) newErrors.facultad = "La facultad es obligatoria.";
    if (!formData.categoriaActual.trim()) newErrors.categoriaActual = "Ingrese su categoría actual.";
    if (!formData.categoriaAspirada.trim()) newErrors.categoriaAspirada = "Ingrese la categoría aspirada.";
    if (!formData.dedicacion) newErrors.dedicacion = "Seleccione un régimen de dedicación.";
    if (!formData.fechaIngreso) newErrors.fechaIngreso = "Seleccione la fecha de ingreso.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validarFormulario()) {
      const solicitudes = JSON.parse(localStorage.getItem("solicitudesPromocion") || "[]");

      const nuevaSolicitud: SolicitudPromocion = {
        id: Date.now(),
        ...formData,
        documentos: [], // 👈 inicializamos vacío
      };

      solicitudes.push(nuevaSolicitud);
      localStorage.setItem("solicitudesPromocion", JSON.stringify(solicitudes));

      // Guardamos el id de la solicitud activa para asociar documentos
      localStorage.setItem("solicitudActiva", JSON.stringify({
        id: nuevaSolicitud.id,
        tipo: "Promocion"
      }));


      setMensajeExito("Solicitud enviada exitosamente ✅");
      setFormData({
        nombre: "",
        cedula: "",
        facultad: "",
        categoriaActual: "",
        categoriaAspirada: "",
        dedicacion: "",
        fechaIngreso: "",
        observaciones: "",
      });
      setErrors({});
    }
  };

  return (
    <div className="form-container">
      <h2>Solicitud de Promoción Docente</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Nombre completo:</label>
        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} />
        {errors.nombre && <span className="error">{errors.nombre}</span>}

        <label>Cédula de identidad:</label>
        <input type="text" name="cedula" value={formData.cedula} onChange={handleChange} />
        {errors.cedula && <span className="error">{errors.cedula}</span>}

        <label>Facultad:</label>
        <input type="text" name="facultad" value={formData.facultad} onChange={handleChange} />
        {errors.facultad && <span className="error">{errors.facultad}</span>}

        <label>Categoría actual:</label>
        <input type="text" name="categoriaActual" value={formData.categoriaActual} onChange={handleChange} />
        {errors.categoriaActual && <span className="error">{errors.categoriaActual}</span>}

        <label>Categoría a la que aspira:</label>
        <input type="text" name="categoriaAspirada" value={formData.categoriaAspirada} onChange={handleChange} />
        {errors.categoriaAspirada && <span className="error">{errors.categoriaAspirada}</span>}

        <label>Régimen de dedicación:</label>
        <select name="dedicacion" value={formData.dedicacion} onChange={handleChange}>
          <option value="">Seleccione</option>
          <option value="Tiempo completo">Tiempo completo</option>
          <option value="Medio tiempo">Medio tiempo</option>
        </select>
        {errors.dedicacion && <span className="error">{errors.dedicacion}</span>}

        <label>Fecha de ingreso a la categoría actual:</label>
        <input type="date" name="fechaIngreso" value={formData.fechaIngreso} onChange={handleChange} />
        {errors.fechaIngreso && <span className="error">{errors.fechaIngreso}</span>}

        <label>Observaciones (opcional):</label>
        <textarea name="observaciones" value={formData.observaciones} onChange={handleChange}></textarea>

        <br />
        <a href="/carga-documentos">Continuar con carga de documentos</a>

        <button type="submit">Enviar solicitud</button>
      </form>
      {mensajeExito && <div id="mensajeExito">{mensajeExito}</div>}
    </div>
  );
};

export default FormularioPromocion;