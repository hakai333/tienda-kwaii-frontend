import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import Navbar from "../components/NavBar";

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [nuevoProd, setNuevoProd] = useState({
    nombre: "",
    precio: "",
    stock: "",
    imagenUrl: "",
    descripcion: "",
  });

  const [editProd, setEditProd] = useState(null);

  const URL = "http://localhost:8080/admin/productos";

  const cargarProductos = async () => {
    try {
      const res = await axios.get(URL);
      setProductos(res.data);
    } catch {
      Swal.fire("Error", "No se pudieron cargar los productos", "error");
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  // Crear producto
  const crearProducto = async () => {
    try {
      await axios.post(URL, nuevoProd);
      Swal.fire("Éxito", "Producto creado correctamente", "success");
      setNuevoProd({ nombre: "", precio: "", stock: "", imagenUrl: "", descripcion: "" });
      cargarProductos();
    } catch {
      Swal.fire("Error", "No se pudo crear el producto", "error");
    }
  };

  // Guardar edición
  const guardarEdicion = async () => {
    try {
      await axios.put(`${URL}/${editProd.id}`, editProd);
      Swal.fire("Éxito", "Producto actualizado", "success");
      setEditProd(null);
      cargarProductos();
    } catch {
      Swal.fire("Error", "No se pudo editar el producto", "error");
    }
  };

  // Eliminar producto
  const eliminarProducto = async (id) => {
    Swal.fire({
      title: "¿Eliminar producto?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      confirmButtonColor: "#d33",
    }).then(async (res) => {
      if (res.isConfirmed) {
        try {
          await axios.delete(`${URL}/${id}`);
          Swal.fire("Eliminado", "Producto eliminado correctamente", "success");
          cargarProductos();
        } catch {
          Swal.fire("Error", "No se pudo eliminar", "error");
        }
      }
    });
  };

  return (
    <>
    <Navbar/>
        <div className="container mt-4">
      <h2>Administración de Productos</h2>
      <hr />

      {/* FORM CREAR */}
      <div className="card p-3 mb-4">
        <h5>Ingresar nuevo producto</h5>

        <input
          className="form-control mb-2"
          placeholder="Nombre"
          value={nuevoProd.nombre}
          onChange={(e) => setNuevoProd({ ...nuevoProd, nombre: e.target.value })}
        />

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Precio"
          value={nuevoProd.precio}
          onChange={(e) => setNuevoProd({ ...nuevoProd, precio: e.target.value })}
        />

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Stock"
          value={nuevoProd.stock}
          onChange={(e) => setNuevoProd({ ...nuevoProd, stock: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="URL Imagen"
          value={nuevoProd.imagenUrl}
          onChange={(e) => setNuevoProd({ ...nuevoProd, imagenUrl: e.target.value })}
        />

        <textarea
          className="form-control mb-2"
          placeholder="Descripción"
          value={nuevoProd.descripcion}
          onChange={(e) =>
            setNuevoProd({ ...nuevoProd, descripcion: e.target.value })
          }
        />

        <button className="btn btn-primary" onClick={crearProducto}>
          Crear producto
        </button>
      </div>

      {/* LISTADO */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Opciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>${p.precio}</td>
              <td>{p.stock}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => setEditProd({ ...p })}
                >
                  Editar
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => eliminarProducto(p.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal Editar */}
      {editProd && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Editar Producto</h5>
                <button className="btn-close" onClick={() => setEditProd(null)}></button>
              </div>

              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  value={editProd.nombre}
                  onChange={(e) =>
                    setEditProd({ ...editProd, nombre: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  value={editProd.precio}
                  onChange={(e) =>
                    setEditProd({ ...editProd, precio: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  value={editProd.stock}
                  onChange={(e) =>
                    setEditProd({ ...editProd, stock: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  value={editProd.imagenUrl}
                  onChange={(e) =>
                    setEditProd({ ...editProd, imagenUrl: e.target.value })
                  }
                />

                <textarea
                  className="form-control mb-2"
                  value={editProd.descripcion}
                  onChange={(e) =>
                    setEditProd({ ...editProd, descripcion: e.target.value })
                  }
                />
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setEditProd(null)}>
                  Cancelar
                </button>
                <button className="btn btn-primary" onClick={guardarEdicion}>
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
