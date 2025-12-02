import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import Navbar from "../components/NavBar";

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const URL = "http://localhost:8080/admin/usuarios";

  // Cargar usuarios
  const cargarUsuarios = async () => {
    try {
      const res = await axios.get(URL);
      setUsuarios(res.data);
    } catch (e) {
      console.error(e);
      Swal.fire("Error", "No se pudieron cargar los usuarios", "error");
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  // Editar usuario
  const guardarCambios = async () => {
    try {
      await axios.put(`${URL}/${editUser.id}`, editUser);

      Swal.fire("Éxito", "Usuario actualizado correctamente", "success");
      setEditUser(null);
      cargarUsuarios();
    } catch (err) {
      Swal.fire("Error", "No se pudo actualizar el usuario", "error");
    }
  };

  // Eliminar usuario
  const eliminarUsuario = async (id) => {
    Swal.fire({
      title: "¿Eliminar usuario?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Eliminar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`${URL}/${id}`);
          Swal.fire("Eliminado", "Usuario eliminado", "success");
          cargarUsuarios();
        } catch {
          Swal.fire("Error", "No se pudo eliminar el usuario", "error");
        }
      }
    });
  };

  return (
    <>
      <Navbar/>
      <div className="container mt-4">
      <h2>Administración de Usuarios</h2>
      <hr />

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Opciones</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>{u.rol}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => setEditUser({ ...u })}
                >
                  Editar
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => eliminarUsuario(u.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal Editar */}
      {editUser && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Editar Usuario</h5>
                <button
                  className="btn-close"
                  onClick={() => setEditUser(null)}
                ></button>
              </div>

              <div className="modal-body">
                <label>Nombre</label>
                <input
                  className="form-control mb-2"
                  value={editUser.nombre}
                  onChange={(e) =>
                    setEditUser({ ...editUser, nombre: e.target.value })
                  }
                />

                <label>Email</label>
                <input
                  className="form-control mb-2"
                  value={editUser.email}
                  onChange={(e) =>
                    setEditUser({ ...editUser, email: e.target.value })
                  }
                />

                <label>Rol</label>
                <select
                  className="form-control"
                  value={editUser.rol}
                  onChange={(e) =>
                    setEditUser({ ...editUser, rol: e.target.value })
                  }
                >
                  <option value="USUARIO">USUARIO</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setEditUser(null)}
                >
                  Cancelar
                </button>
                <button className="btn btn-primary" onClick={guardarCambios}>
                  Guardar cambios
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
    </>
    
  );
}
