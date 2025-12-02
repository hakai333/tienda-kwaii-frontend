import React, { useEffect, useState } from "react";
import Navbar from "../components/NavBar";
import { Carousel } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

import oferta1 from "../assets/images/oferta(1).png";
import oferta2 from "../assets/images/oferta(2).png";
import oferta3 from "../assets/images/oferta(3).png";

export default function UserHome() {
  const [productos, setProductos] = useState([]);

  const fmt = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  });

  useEffect(() => {
    try {
      const prods = JSON.parse(localStorage.getItem("APP_PRODS")) || [];
      setProductos(prods);
    } catch {
      setProductos([]);
    }
  }, []);

  const addToCart = (p) => {
    try {
      const cart = JSON.parse(localStorage.getItem("APP_CART")) || [];
      const existing = cart.find((i) => i.id === p.id);
      if (existing) existing.qty = (existing.qty || 1) + 1;
      else cart.push({ id: p.id, name: p.nombre, price: p.precio, qty: 1 });
      localStorage.setItem("APP_CART", JSON.stringify(cart));
      alert(`${p.nombre} agregado al carrito`);
    } catch {
      alert("Error agregando al carrito");
    }
  };

  return (
    <>
      <Navbar />
      <main>
        <Carousel>
          <Carousel.Item>
            <img className="d-block w-100" src={oferta1} alt="Oferta 1" />
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100" src={oferta2} alt="Oferta 2" />
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100" src={oferta3} alt="Oferta 3" />
          </Carousel.Item>
        </Carousel>

        {/* Productos destacados */}
        <div className="container py-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="mb-0">Productos destacados</h3>
            <a
              id="btnLight"
              className="btn btn-outline-primary btn-sm"
              href="/productos"
            >
              Ver catálogo
            </a>
          </div>

          <div className="row g-4">
            {productos.length === 0 && (
              <div className="col-12">
                <div className="alert alert-info">
                  Aún no hay productos disponibles. 
                </div>
              </div>
            )}

            {productos.slice(0, 3).map((p) => (
              <div key={p.id} className="col-12 col-sm-6 col-lg-4">
                <div className="card h-100 kawaii-card">
                  <img
                    src={p.img ? `/assets/image/${p.img}` : `https://picsum.photos/seed/prod${p.id}/600/400`}
                    className="card-img-top"
                    alt={p.nombre}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{p.nombre}</h5>
                    <p className="text-muted small mb-2">Stock: {p.stock}</p>
                    <div className="mt-auto d-flex justify-content-between align-items-center">
                      <span className="fw-bold">{fmt.format(Number(p.precio) || 0)}</span>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => addToCart(p)}
                      >
                        Agregar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
