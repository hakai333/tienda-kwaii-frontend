import { Link, useNavigate } from "react-router-dom";
import React from "react";
import Swal from "sweetalert2";

export default function NavBar() {
  const user = JSON.parse(localStorage.getItem("usuario"));
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "Cerrarás sesión.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("user");
        navigate("/login");
      }
    });
  };

  const handleBack = () => {
    const maxBackRoute = user?.rol === "ADMIN" ? "/admin/home" : "/inicio";
    if (window.location.pathname !== maxBackRoute) {
      navigate(maxBackRoute);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-kawaii mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to={user?.rol === "ADMIN" ? "/admin/users" : "/inicio"}>
          🐼 Tienda Kwaii
        </Link>
        <div>
          {user?.rol === "USUARIO" && (
            <>
              <Link className="btn kawaii-btn me-2" to="/inicio">Inicio</Link>
              <Link className="btn kawaii-btn me-2" to="/productos">Productos</Link>
            </>
          )}

          {user?.rol === "ADMIN" && (
            <>
              <Link className="btn kawaii-btn me-2" to="/admin/users">Usuarios</Link>
              <Link className="btn kawaii-btn me-2" to="/admin/productos">Productos</Link>
            </>
          )}
          

          <button onClick={handleBack} className="btn btn-secondary me-2">
            Atrás
          </button>

          <button onClick={handleLogout} className="btn btn-danger">
            Salir
          </button>
        </div>
      </div>
    </nav>
  );
}
