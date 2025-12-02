import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserHome from "./pages/UserHome";
import Productos from "./pages/Productos";
import AdminUsuarios from "./pages/AdminUsuario";
import AdminProductos from "./pages/AdminProductos";
import AdminHome from "./pages/AdminHome";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Inicializar usuario desde localStorage al cargar la app
  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("usuario"));
      if (storedUser && storedUser.email && storedUser.rol) {
        setUser(storedUser);
      } else {
        localStorage.removeItem("usuario");
      }
    } catch {
      localStorage.removeItem("usuario");
      // se agrega finally
    } finally {
        setLoading(false);
    }
  }, []);

  // se agregar el if
  if (loading) {
    return <div>Cargando...</div>
  }

  // Función para actualizar usuario después del login
  const handleSetUser = (usuario) => {
    setUser(usuario);
    localStorage.setItem("usuario", JSON.stringify(usuario));
  };

  // verificacion de estado para 
  console.log("Estado user en App:", user);

   return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {/* Usuario Normal */}
        <Route
          path="/inicio"
          element={user?.rol === "USUARIO" ? <UserHome /> : <Navigate to="/login" />}
        />
        <Route
          path="/productos"
          element={user?.rol === "USUARIO" ? <Productos /> : <Navigate to="/login" />}
        />

        {/* Admin */}
        <Route
          path="/admin/home"
          element={user?.rol === "ADMIN" ? <AdminHome /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/users"
          element={user?.rol === "ADMIN" ? <AdminUsuarios /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/productos"
          element={user?.rol === "ADMIN" ? <AdminProductos /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
