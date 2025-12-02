import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";

export default function Register() {
  const [nombre, setName] = useState("");
  const [apellido, setLastname] = useState(""); 
  const [email, setEmail] = useState("");
  const [contrasena, setPassword] = useState("");
  const navigate = useNavigate();
  const [errors, setErrores] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Validaciones
  const validate = () => {
    const newErrores = {};
    // VALIDAR EMAIL
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!nombre.trim()) {
      newErrores.nombre = "El nombre es obligatorio!"
    } 
    if(!apellido.trim()) {
      newErrores.apellido = "El apellido es obligatorio!"
    } 
    if(!email.trim()) {
      newErrores.email = "El email es obligatorio!"
    } else if (!emailValido.test(email)) {
      newErrores.email = "Formato de email invalido!"
    }

    // VALIDAR CONTRASENAS
    if (!contrasena.trim()) {
      newErrores.contrasena = "La contraseña es obligatoria";
    } else if (contrasena.length < 6) {
      newErrores.contrasena = "La contraseña debe tener mínimo 6 caracteres";
    }
    
    setErrores(newErrores);
    return Object.keys(newErrores).length === 0;




  }
  

  const handleRegister = async () => {
    if(!validate()) return;


    try {
      const response = await axios.post("http://localhost:8080/auth/register", {
        nombre: nombre,
        apellido: apellido,
        email: email.trim().toLowerCase(),
        contrasena: contrasena,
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


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <div className="kawaii-card text-center">
        <h2 className="mb-3">🎀 Crear Cuenta 🎀</h2>
        
        <input className="form-control kawaii-input mb-3" placeholder="Ingresa tu nombre" onChange={(e) => setName(e.target.value)} />
        {errors.nombre && <p className="text-danger"> {errors.nombre}  </p>}
        <input className="form-control kawaii-input mb-3" placeholder="Ingresa tu apellido" onChange={(e) => setLastname(e.target.value)} />
        {errors.apellido && <p className="text-danger"> {errors.apellido}  </p>}
        <input className="form-control kawaii-input mb-3" type="email" placeholder="Ingresa tu correo" onChange={(e) => setEmail(e.target.value)} />
        {errors.email && <p className="text-danger"> {errors.email}  </p>}

        <div className="input-group mb-3">
          <input 
            className="form-control kawaii-input mb-3" 
            type={showPassword ? "text" : "password"} 
            placeholder="Ingresa tu contraseña" 
            onChange={(e) => setPassword(e.target.value)} />
          <button
            className="btn btn-outline-secondary" // Clases de Bootstrap
            type="button"
            onClick={togglePasswordVisibility}
            style={{ height: '48px' }}
          >
            
            <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </button>
        </div>
        

        {errors.email && <p className="text-danger"> {errors.email}  </p>}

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
