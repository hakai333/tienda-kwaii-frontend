import { Link } from "react-router-dom";
import React from "react";

export default function NavBar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-kawaii mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to={user?.role === "admin" ? "/admin/users" : "/inicio"}>
          🐼 Tienda Kwaii
        </Link>

        <div>
          {user?.role === "user" && (
            <>
              <Link className="btn kawaii-btn me-2" to="/inicio">Inicio</Link>
              <Link className="btn kawaii-btn me-2" to="/productos">Productos</Link>
            </>
          )}

          {user?.role === "admin" && (
            <>
              <Link className="btn kawaii-btn me-2" to="/admin/users">Usuarios</Link>
              <Link className="btn kawaii-btn me-2" to="/admin/products">Productos</Link>
            </>
          )}

          <button onClick={handleLogout} className="btn btn-danger">Salir</button>
        </div>
      </div>
    </nav>
  );
}
