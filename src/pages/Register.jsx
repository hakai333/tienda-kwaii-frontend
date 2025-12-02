import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState(""); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    // Validaciones
    if (!name.trim() || !lastname.trim()) {
      return Swal.fire({
        title: "Error",
        text: "Por favor, ingrese su nombre y apellido.",
        icon: "error",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#dc3545",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      return Swal.fire({
        title: "Error",
        text: "Por favor, ingresa un correo válido.",
        icon: "error",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#dc3545",
      });
    }

    if (!password.trim()) {
      return Swal.fire({
        title: "Error",
        text: "Por favor, ingrese su contraseña.",
        icon: "error",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#dc3545",
      });
    }

    try {
      const response = await axios.post("http://localhost:8080/auth/register", {
        nombre: name,
        apellido: lastname,
        email: email.trim().toLowerCase(),
        contrasena: password,
      });

      Swal.fire({
        title: "¡Registro exitoso!",
        text: response.data.mensaje,
        icon: "success",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#28a745",
      }).then(() => navigate("/login"));

    } catch (error) {
      Swal.fire({
        title: "Error",
        text: error.response?.data?.mensaje || "Error al conectar con el servidor",
        icon: "error",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#dc3545",
      });
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <div className="kawaii-card text-center">
        <h2 className="mb-3">🎀 Crear Cuenta 🎀</h2>

        <input className="form-control kawaii-input mb-3" placeholder="Ingresa tu nombre" onChange={(e) => setName(e.target.value)} />
        <input className="form-control kawaii-input mb-3" placeholder="Ingresa tu apellido" onChange={(e) => setLastname(e.target.value)} />
        <input className="form-control kawaii-input mb-3" type="email" placeholder="Ingresa tu correo" onChange={(e) => setEmail(e.target.value)} />
        <input className="form-control kawaii-input mb-3" type="password" placeholder="Ingresa tu contraseña" onChange={(e) => setPassword(e.target.value)} />

        <p className="text-center mt-3">
          ¿Ya tienes una cuenta?{" "}
          <span style={{ color: "purple", cursor: "pointer" }} onClick={() => navigate("/login")}>
            Ingresa aquí
          </span>
        </p>

        <button className="kawaii-btn w-100" onClick={handleRegister}>
          Registrar
        </button>
      </div>
    </div>
  );
}
