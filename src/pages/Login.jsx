import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [contrasena, setContrasena] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Regex básico para validar email
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // --- Validaciones Frontend ---
    if (!email.trim()) {
      return Swal.fire({
        title: "Error",
        text: "Por favor, ingrese su correo electrónico.",
        icon: "error",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#dc3545",
      });
    }

    if (!emailValido.test(email)) {
      return Swal.fire({
        title: "Error",
        text: "Por favor, ingresa un correo válido (ej: nombre@correo.com).",
        icon: "error",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#dc3545",
      });
    }

    if (!contrasena.trim()) {
      return Swal.fire({
        title: "Error",
        text: "Por favor, ingrese su contraseña.",
        icon: "error",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#dc3545",
      });
    }

    // --- Petición al backend ---
    try {
      const response = await axios.post("http://localhost:8080/auth/login", {
        email,
        contrasena,
      });
      //console.log("Usuario logueado:", usuario);

      // --- Aquí asumimos que el backend devuelve también el rol ---
      if (response.data.mensaje === "Login exitoso") {
        const usuario = { email: response.data.email, rol: response.data.rol }; // rol real del backend
        
        setUser(usuario);
        localStorage.setItem("usuario", JSON.stringify(usuario));


        Swal.fire({
          title: "¡Inicio de sesión exitoso!",
          text: "Has iniciado sesión correctamente.",
          icon: "success",
          confirmButtonText: "Aceptar",
          confirmButtonColor: "#28a745",
        }).then(() => {
          // Redirige según rol
          if (usuario.rol === "ADMIN") {
            navigate("/admin/home"); // o la página de admin principal
          } else {
            navigate("/inicio"); // usuario normal
          }
        });
      }
    } catch (error) {
        console.log("Axios Error:", error);           // Muestra el error completo
        console.log("Error Response:", error.response); // Muestra la respuesta del backend (si hay)
        Swal.fire({
            title: "Error",
            text: error.response
            ? JSON.stringify(error.response.data)
            : error.message,
            icon: "error",
        });
    }
};

  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <h2 className="text-center mb-4">✨ Iniciar Sesión ✨</h2>

      <form onSubmit={handleSubmit} className="card p-4 shadow">
        <div className="mb-3">
          <input
            type="email"
            className="form-control kawaii-input mb-2"
            placeholder="Ingresa tu correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            className="form-control kawaii-input mb-2"
            placeholder="Ingresa tu contraseña"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
          />
        </div>

        <button type="submit" className="kawaii-btn w-100">
          Ingresar
        </button>

        <p className="text-center mt-3">
          ¿No tienes cuenta?{" "}
          <span
            style={{ color: "purple", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Regístrate aquí
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
