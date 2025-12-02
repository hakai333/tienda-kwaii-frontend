import React from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";


export default function AdminHome() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("usuario"));
  

  return (
    <>
      <NavBar />

      <div className="container py-5" style={{ maxWidth: "700px" }}>
        <h2 className="text-center mb-4">✨ Panel de Administrador ✨</h2>

        <div className="card shadow p-4">
          <p className="text-center mb-4">
            🎀 Bienvenido al panel de administración 🎀
            <br></br>  
            Desde aquí puedes gestionar los usuarios y los productos de Tienda Kwaii
          </p>

          <div className="d-flex flex-column gap-3">

            <button
              className="btn btn-primary"
              onClick={() => navigate("/admin/users")}
            >
              👤 Gestión de Usuarios
            </button>

            <button
              className="btn btn-success"
              onClick={() => navigate("/admin/productos")}
            >
              📦 Gestión de Productos
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/inicio")}
            >
              🏠 Volver al Inicio
            </button>

          </div>
        </div>
      </div>
    </>
  );
}
