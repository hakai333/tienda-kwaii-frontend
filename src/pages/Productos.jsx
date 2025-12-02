import Navbar from "../components/NavBar";
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);

  // Formateador de precio CLP
  const fmt = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  });

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const res = await axios.get("http://localhost:8080/admin/productos"); // ruta pública que devuelve todos los productos
        //console.log("Respuesta del backend:", res);
        setProducts(res.data);
      } catch (err) {
        console.error("Error cargando productos:", err);
        setProducts([]);
      }
    };

    cargarProductos();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h2 className="mb-4 text-center">🍜 Nuestros Productos 🍡</h2>

        <div className="row">
          {products.length === 0 && (
            <div className="col-12">
              <div className="alert alert-info text-center">
                Aún no hay productos disponibles.
              </div>
            </div>
          )}

          {products.map((p) => (
            <div className="col-md-4 mb-4" key={p.id}>
              <div className="kawaii-card text-center p-3 h-100">
                <img
                  src={p.img || `https://picsum.photos/seed/prod${p.id}/300/200`}
                  className="img-fluid mb-3"
                  alt={p.nombre}
                />
                <h5>{p.nombre}</h5>
                <p>{fmt.format(Number(p.precio) || 0)}</p>
                <button className="kawaii-btn w-100">Compraruwu</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
