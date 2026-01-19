import React, { useState } from "react";
import "../styles/formulario-solicitud-recategorizacion.css";

interface Documento {
  id: number;
  tipoDoc: string;
  archivo: string;
  comentario?: string;
  fecha: string;
}

interface SolicitudRecategorizacion {
  id: number;
  nombre: string;
  cedula: string;
  facultad: string;
  categoriaActual: string;
  tiempoCategoria: number | "";
  justificacion: string;
  documentos: Documento[]; // 👈 nuevo campo
}

const FormularioRecategorizacion: React.FC = () => {
  const [formData, setFormData] = useState<Omit<SolicitudRecategorizacion, "id" | "documentos">>({
    nombre: "",
    cedula: "",
    facultad: "",
    categoriaActual: "",
    tiempoCategoria: "",
    justificacion: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mensajeExito, setMensajeExito] = useState("");

  const validarFormulario = (): boolean => {
    const newErrors: Record<string, string> = {};

    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    const cedulaValida = /^[0-2][0-9]{9}$/;

    if (!formData.nombre.trim() || !soloLetras.test(formData.nombre)) {
      newErrors.nombre = "Ingrese solo letras en el nombre.";
    }

    if (!formData.cedula.trim() || !cedulaValida.test(formData.cedula)) {
      newErrors.cedula = "Ingrese una cédula válida de 10 dígitos.";
    }

    if (!formData.facultad.trim() || !soloLetras.test(formData.facultad)) {
      newErrors.facultad = "Ingrese solo letras en la facultad.";
    }

    if (!formData.categoriaActual.trim() || !soloLetras.test(formData.categoriaActual)) {
      newErrors.categoriaActual = "Ingrese solo letras en la categoría actual.";
    }

    if (formData.tiempoCategoria === "" || Number(formData.tiempoCategoria) < 0) {
      newErrors.tiempoCategoria = "Ingrese un número válido de años.";
    }

    if (!formData.justificacion.trim()) {
      newErrors.justificacion = "La justificación es obligatoria.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "tiempoCategoria" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validarFormulario()) {
      const solicitudes = JSON.parse(localStorage.getItem("solicitudesRecategorizacion") || "[]");

      const nuevaSolicitud: SolicitudRecategorizacion = {
        id: Date.now(),
        ...formData,
        documentos: [], // 👈 inicializamos vacío
      };

      solicitudes.push(nuevaSolicitud);
      localStorage.setItem("solicitudesRecategorizacion", JSON.stringify(solicitudes));

      // Guardamos el id de la solicitud activa para asociar documentos
      localStorage.setItem("solicitudActiva", JSON.stringify({
        id: nuevaSolicitud.id,
        tipo: "Recategorizacion"
      }));

      setMensajeExito("✅ Solicitud de recategorización enviada correctamente.");
      setFormData({
        nombre: "",
        cedula: "",
        facultad: "",
        categoriaActual: "",
        tiempoCategoria: "",
        justificacion: "",
      });
      setErrors({});
    }
  };

  return (
    <div className="form-container">
      <h2>Solicitud de Recategorización Docente</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Nombre completo:</label>
        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} />
        {errors.nombre && <span className="error">{errors.nombre}</span>}

        <label>Cédula de identidad:</label>
        <input type="text" name="cedula" value={formData.cedula} onChange={handleChange} />
        {errors.cedula && <span className="error">{errors.cedula}</span>}

        <label>Facultad o unidad académica:</label>
        <input type="text" name="facultad" value={formData.facultad} onChange={handleChange} />
        {errors.facultad && <span className="error">{errors.facultad}</span>}

        <label>Categoría actual:</label>
        <input type="text" name="categoriaActual" value={formData.categoriaActual} onChange={handleChange} />
        {errors.categoriaActual && <span className="error">{errors.categoriaActual}</span>}

        <label>Tiempo en la categoría actual (años):</label>
        <input type="number" name="tiempoCategoria" value={formData.tiempoCategoria} onChange={handleChange} min="0" />
        {errors.tiempoCategoria && <span className="error">{errors.tiempoCategoria}</span>}

        <label>Justificación de la recategorización:</label>
        <textarea name="justificacion" value={formData.justificacion} onChange={handleChange}></textarea>
        {errors.justificacion && <span className="error">{errors.justificacion}</span>}

        <br />
        <a href="/carga-documentos">Continuar con carga de documentos</a>

        <button type="submit">Enviar solicitud</button>
      </form>
      {mensajeExito && <div id="mensajeExito">{mensajeExito}</div>}
    </div>
  );
};

export default FormularioRecategorizacion;