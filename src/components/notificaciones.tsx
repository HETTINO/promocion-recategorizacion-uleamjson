import React, { useEffect, useState } from "react";
import "../styles/notificaciones.css";

interface Notificacion {
  id: number;
  mensaje: string;
  fecha: string;
  leida: boolean;
}

const Notificaciones: React.FC = () => {
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>([]);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("notificaciones") || "[]");
    setNotificaciones(data);
  }, []);

  const marcarLeida = (id: number) => {
    const nuevas = notificaciones.map((n) =>
      n.id === id ? { ...n, leida: !n.leida } : n
    );
    setNotificaciones(nuevas);
    localStorage.setItem("notificaciones", JSON.stringify(nuevas));
  };

  const eliminarNotificacion = (id: number) => {
    const nuevas = notificaciones.filter((n) => n.id !== id);
    setNotificaciones(nuevas);
    localStorage.setItem("notificaciones", JSON.stringify(nuevas));
    setMensaje("❌ Notificación eliminada correctamente.");
  };

  return (
    <div className="container">
      <h2>Mis Notificaciones</h2>
      {mensaje && <div className="info">{mensaje}</div>}
      {notificaciones.length > 0 ? (
        <ul className="lista-notificaciones">
          {notificaciones.map((n) => (
            <li key={n.id} className={n.leida ? "notificacion leida" : "notificacion"}>
              <div>
                <p>{n.mensaje}</p>
                <small>{new Date(n.fecha).toLocaleString()}</small>
              </div>
              <div className="acciones">
                <button onClick={() => marcarLeida(n.id)}>
                  {n.leida ? "Marcar como no leída" : "Marcar como leída"}
                </button>
                <button onClick={() => eliminarNotificacion(n.id)}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No tienes notificaciones.</p>
      )}
      <a href="/panel-docente">← Volver al panel</a>
    </div>
  );
};

export default Notificaciones;