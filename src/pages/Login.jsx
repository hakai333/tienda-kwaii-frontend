import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";


function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [contrasena, setContrasena] = useState("");
  const navigate = useNavigate();
  const [errors, setErrores] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // VALIDACION
  const validate = () => {
    const newErrores = {};

    // VALIDAR EMAIL
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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




  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!validate()) return;
    
    // --- Petición al backend ---
    try {
      const response = await axios.post("http://localhost:8080/auth/login", {
        email,
        contrasena,
      });
      

      // --- Aquí asumimos que el backend devuelve también el rol ---
      if (response.data.mensaje === "Login exitoso") {
        const usuario = { email: response.data.email, rol: response.data.rol }; 
        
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
        // PARA PRUEBA DE ERRORES
        //console.log("Axios Error:", error);           // Muestra el error completo
        //console.log("Error Response:", error.response); // Muestra la respuesta del backend (si hay)
        Swal.fire({
            title: "Error",
            text: error.response
            ? JSON.stringify(error.response.data)
            : error.message,
            icon: "error",
        });
    }
};



const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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
        {errors.email && <p className="text-danger"> {errors.email}  </p>}

        <div className="input-group mb-3">
          <input
            type={showPassword ? "text" : "password"}
            className="form-control kawaii-input mb-2"
            placeholder="Ingresa tu contraseña"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
          />
          <button
            className="btn btn-outline-secondary" // Clases de Bootstrap
            type="button"
            onClick={togglePasswordVisibility}
            style={{ height: '48px' }}
            >
            
            <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </button>
        </div>
        {errors.contrasena && <p className="text-danger"> {errors.contrasena} </p>}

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
