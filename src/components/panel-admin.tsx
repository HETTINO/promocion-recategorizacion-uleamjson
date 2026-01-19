import React, { useEffect, useState } from "react";
import "../styles/panel-admin.css";

interface Usuario {
  id: number;
  correo: string;
  rol: string;
  password: string;
}

interface Criterio {
  categoria: string;
  texto: string;
}

const PanelAdmin: React.FC = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [nuevoUsuario, setNuevoUsuario] = useState("");
  const [criterios, setCriterios] = useState<Criterio[]>([]);
  const [categoria, setCategoria] = useState("Auxiliar");
  const [criterioTexto, setCriterioTexto] = useState("");
  const [reporte, setReporte] = useState("");
  const [rolUsuario, setRolUsuario] = useState("Docente");
  const [passwordUsuario, setPasswordUsuario] = useState("");


  // Cargar datos iniciales
  useEffect(() => {
    const dataUsuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const dataCriterios = JSON.parse(localStorage.getItem("criterios") || "[]");
    setUsuarios(dataUsuarios);
    setCriterios(dataCriterios);
  }, []);

  // Gestión de usuarios
  const agregarUsuario = () => {
    if (!nuevoUsuario.trim() || !passwordUsuario.trim()) return;

    const nuevo: Usuario = { 
        id: Date.now(), 
        correo: nuevoUsuario, 
        rol: rolUsuario, 
        password: passwordUsuario 
    };

    const actualizados = [...usuarios, nuevo];
    setUsuarios(actualizados);
    localStorage.setItem("usuarios", JSON.stringify(actualizados));

    // Reset de campos
    setNuevoUsuario("");
    setRolUsuario("Docente");
    setPasswordUsuario("");
 };

  const eliminarUsuario = (id: number) => {
    const actualizados = usuarios.filter((u) => u.id !== id);
    setUsuarios(actualizados);
    localStorage.setItem("usuarios", JSON.stringify(actualizados));
  };

  // Gestión de criterios
  const guardarCriterio = () => {
    if (!criterioTexto.trim()) return;
    const nuevo: Criterio = { categoria, texto: criterioTexto };
    const actualizados = [...criterios, nuevo];
    setCriterios(actualizados);
    localStorage.setItem("criterios", JSON.stringify(actualizados));
    setCriterioTexto("");
  };

  const eliminarCriterio = (index: number) => {
    const actualizados = criterios.filter((_, i) => i !== index);
    setCriterios(actualizados);
    localStorage.setItem("criterios", JSON.stringify(actualizados));
  };

  // Generar reporte institucional
  const generarReporte = () => {
    const totalUsuarios = usuarios.length;
    const totalCriterios = criterios.length;
    setReporte(
      `📊 Reporte institucional:\n- Usuarios registrados: ${totalUsuarios}\n- Criterios definidos: ${totalCriterios}`
    );
  };

  return (
    <div className="panel-admin">
      <header>
        <h1>Panel del Administrador</h1>
        <nav>
          <a href="#usuarios">Usuarios</a>
          <a href="#criterios">Criterios</a>
          <a href="#reportes">Reportes</a>
          <a href="/">Cerrar sesión</a>
        </nav>
      </header>

      <main>
        {/* Gestión de usuarios */}
        <section id="usuarios">
            <h2>Gestión de Usuarios</h2>
            <input
                type="text"
                placeholder="Correo institucional"
                value={nuevoUsuario}
                onChange={(e) => setNuevoUsuario(e.target.value)}
            />
            <select value={rolUsuario} onChange={(e) => setRolUsuario(e.target.value)}>
                <option value="Docente">Docente</option>
                <option value="Revisor">Revisor</option>
                <option value="Aprobador">Aprobador Final</option>
                <option value="Administrador">Administrador</option>
            </select>
            <input
                type="password"
                placeholder="Contraseña inicial"
                value={passwordUsuario}
                onChange={(e) => setPasswordUsuario(e.target.value)}
            />
            <button onClick={agregarUsuario}>Agregar</button>
            <ul>
                {usuarios.map((u) => (
                <li key={u.id}>
                    {u.correo} — Rol: {u.rol}
                    <button onClick={() => eliminarUsuario(u.id)}>Eliminar</button>
                </li>
                ))}
            </ul>
        </section>


        {/* Gestión de criterios */}
        <section id="criterios">
          <h2>Criterios por Categoría</h2>
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="Auxiliar">Auxiliar</option>
            <option value="Principal">Principal</option>
          </select>
          <textarea
            rows={4}
            placeholder="Describa los criterios..."
            value={criterioTexto}
            onChange={(e) => setCriterioTexto(e.target.value)}
          />
          <button onClick={guardarCriterio}>Guardar criterio</button>

          <ul>
            {criterios.map((c, i) => (
                <li key={i}>
                <strong>{c.categoria}:</strong> {c.texto}
                <button onClick={() => eliminarCriterio(i)}>Eliminar</button>
                </li>
            ))}
          </ul>
        </section>

        {/* Reportes */}
        <section id="reportes">
          <h2>Reportes</h2>
          <button onClick={generarReporte}>Generar reporte institucional</button>
          <pre>{reporte}</pre>
        </section>
      </main>
    </div>
  );
};

export default PanelAdmin;