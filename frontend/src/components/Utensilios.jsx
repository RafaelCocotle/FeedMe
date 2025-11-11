// src/components/Utensilios.jsx
import React, { useEffect, useState } from "react";
import api from "../api";

export default function Utensilios({ user }) {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const load = async () => {
    try {
      const res = await api.get(`/api/utensilios/${user.id}`);
      setItems(res.data);
    } catch (err) {
      console.error(err);
      setItems([]);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/utensilios/", {
        name,
        description: desc,
        quantity: 1,
        user_id: user.id,
      });
      setName("");
      setDesc("");
      load();
    } catch (err) {
      console.error(err);
      alert("Error agregando utensilio");
    }
  };

  const remove = async (id) => {
    if (!confirm("¿Eliminar utensilio?")) return;
    try {
      await api.delete(`/api/utensilios/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Error eliminando");
    }
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "2rem 1rem",
        textAlign: "left",
      }}
    >
      <h2 style={{ marginBottom: "1.5rem", textAlign: "center", color: "#333" }}>
        Mis Utensilios
      </h2>

      <form
        onSubmit={add}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "1.5rem",
          justifyContent: "center",
        }}
      >
        <input
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            flex: "1 1 40%",
            padding: "0.6rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
        <input
          placeholder="Descripción"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          style={{
            flex: "1 1 40%",
            padding: "0.6rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            background: "#4f46e5",
            border: "none",
            padding: "0.6rem 1.2rem",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer",
            fontWeight: "500",
          }}
        >
          Agregar
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {items.length === 0 && (
          <li style={{ textAlign: "center", color: "#888" }}>
            No hay utensilios registrados
          </li>
        )}
        {items.map((u) => (
          <li
            key={u.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#f9f9f9",
              padding: "0.8rem 1rem",
              marginBottom: "10px",
              borderRadius: "8px",
              border: "1px solid #e0e0e0",
            }}
          >
            <div>
              <strong style={{ color: "#333" }}>{u.name}</strong>
              <div style={{ fontSize: "0.9rem", color: "#666" }}>
                {u.description}
              </div>
            </div>
            <button
              onClick={() => remove(u.id)}
              style={{
                background: "#ef4444",
                border: "none",
                padding: "0.4rem 0.8rem",
                borderRadius: "6px",
                color: "white",
                cursor: "pointer",
              }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
