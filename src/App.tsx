import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/login";
import PanelDocente from "./components/panel-docente";
import PanelRevisor from "./components/panel-revisor";
import PanelAprobacion from "./components/panel-aprobacion";
import PanelAdmin from "./components/panel-admin";

import TipoSolicitud from "./components/tipo-solicitudes"; 
import FormularioPromocion from "./components/formulario-solicitud-promocion"; 
import FormularioRecategorizacion from "./components/formulario-solicitud-recategorizacion";
import CargaDocumentos from "./components/carga-documentos";
import ListadoDocumentos from "./components/listado-documentos";
import HistorialSolicitudes from "./components/historial-solicitudes";
import Notificaciones from "./components/notificaciones";
import PerfilDocente from "./components/perfil-docente";
import HistorialRevisor from "./components/historial-solicitudes-revisor";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/panel-docente" element={<PanelDocente />} />
        <Route path="/panel-revisor" element={<PanelRevisor />} />
        <Route path="/panel-aprobacion" element={<PanelAprobacion />} />
        <Route path="/panel-admin" element={<PanelAdmin />} />

        <Route path="/tipo-solicitudes" element={<TipoSolicitud />} />
        <Route path="/formulario-solicitud-promocion" element={<FormularioPromocion />} />
        <Route path="/formulario-solicitud-recategorizacion" element={<FormularioRecategorizacion />} />
        <Route path="/carga-documentos" element={<CargaDocumentos />} />
        <Route path="/listado-documentos" element={<ListadoDocumentos />} />
        <Route path="/historial-solicitudes" element={<HistorialSolicitudes />} />
        
        <Route path="/notificaciones" element={<Notificaciones />} />
        <Route path="/perfil-docente" element={<PerfilDocente />} />
        <Route path="/historial-solicitudes-revisor" element={<HistorialRevisor />} />
      </Routes>
    </Router>
  );
}

export default App;