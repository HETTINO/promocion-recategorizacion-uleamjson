import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import logoUleam from "../assets/images/LOGO-ULEAM-VERTICAL.png";

const Login: React.FC = () => {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [mensajeError, setMensajeError] = useState("");
  const navigate = useNavigate();

  const validarLogin = () => {
    const user = usuario.trim();
    const pass = clave.trim();

    // Leer usuarios registrados por el admin 
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    if (usuarios.length === 0) {
        const usuariosPorDefecto = [ 
            { id: 1, correo: "docente", rol: "Docente", password: "1234" }, 
            { id: 2, correo: "revisor", rol: "Revisor", password: "1234" }, 
            { id: 3, correo: "aprobador", rol: "Aprobador", password: "1234" }, 
            { id: 4, correo: "admin", rol: "Administrador", password: "1234" }, 
        ]; 

        localStorage.setItem("usuarios", JSON.stringify(usuariosPorDefecto));
    };
     
    // Buscar coincidencia de correo + contraseña 
    const encontrado = usuarios.find( (u: any) => u.correo === user && u.password === pass ); 

    if (!encontrado) { setMensajeError("Usuario o clave incorrectos."); return; }

    let destino = "/"; 
    switch (encontrado.rol) { 
        case "Docente": destino = "/panel-docente"; break; 
        case "Revisor": destino = "/panel-revisor"; break; 
        case "Aprobador": destino = "/panel-aprobacion"; break; 
        case "Administrador": destino = "/panel-admin"; break; 
        default: destino = "/"; 
    }

    // Guardar en JSON local 
    const datosLogin = { 
        usuario: encontrado.correo, 
        rol: encontrado.rol, 
        fecha: new Date().toISOString(), 
    }; 
    
    localStorage.setItem("loginData", JSON.stringify(datosLogin)); 
    
    // Navegar al panel correspondiente 
    navigate(destino);
  };

  return (
    <div className="login-page">
        <div className="login-container">
        <img src={logoUleam} alt="Logo ULEAM" className="logo-uleam" />
        <h2>ULEAM - Inicio de Sesión</h2>
        <input
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            placeholder="Ej: p0123456789@uleam.edu.ec"
            required
        />
        <input
            type="password"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            placeholder="Contraseña"
            required
        />
        <button onClick={validarLogin} className="login-button">Ingresar</button>
        {mensajeError && <div className="error">{mensajeError}</div>}
        </div>
    </div>
  );
};

export default Login;