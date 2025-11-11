import React, { useState } from "react";
import api from "../api";

export default function Recetas({ user }) {
  const [receta, setReceta] = useState(null);
  const [nota, setNota] = useState("");
  const [msg, setMsg] = useState(null);

  const generar = async () => {
    try {
      const res = await api.get("/recetas"); // backend devuelve lista dummy
      const arr = res.data;
      if (!arr || arr.length === 0) {
        setReceta(null);
        return;
      }
      const r = arr[Math.floor(Math.random() * arr.length)];
      setReceta(r);
      setMsg(null);
      setNota("");
    } catch (err) {
      console.error(err);
      setReceta(null);
    }
  };

  const guardar = async () => {
    if (!receta) return;
    try {
      await api.post("/recipes", {
        user_id: user.id,
        receta_id: Math.floor(Math.random() * 100000),
        receta_titulo: receta.nombre,
        origen: "dummy",
        nota_usuario: nota,
      });
      setMsg("Receta guardada en favoritas");
    } catch (err) {
      console.error(err);
      setMsg("Error guardando receta");
    }
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "2rem 1rem",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "1.5rem", color: "#333" }}>
        Generador de Recetas (Dummy)
      </h2>

      <button
        onClick={generar}
        style={{
          background: "#4f46e5",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "0.7rem 1.5rem",
          fontWeight: "500",
          cursor: "pointer",
        }}
      >
        Generar Receta
      </button>

      {receta && (
        <div
          style={{
            background: "#f9f9f9",
            border: "1px solid #e0e0e0",
            borderRadius: "10px",
            padding: "1.5rem",
            marginTop: "1.5rem",
            textAlign: "left",
          }}
        >
          <h3 style={{ color: "#333", marginBottom: "0.5rem" }}>
            {receta.nombre}
          </h3>

          <p style={{ marginBottom: "0.5rem", fontWeight: "bold", color: "#444" }}>
            Ingredientes:
          </p>
          <ul style={{ marginTop: 0, marginBottom: "1rem", paddingLeft: "1.5rem" }}>
            {receta.ingredientes.map((ing, i) => (
              <li key={i} style={{ color: "#555", marginBottom: "0.25rem" }}>
                {ing}
              </li>
            ))}
          </ul>

          <p style={{ marginBottom: "1rem", color: "#555" }}>
            <strong>Tiempo de preparación:</strong> {receta.tiempo_preparacion} min
          </p>

          <textarea
            placeholder="Escribe una nota personal..."
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            style={{
              width: "100%",
              minHeight: "80px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              padding: "0.8rem",
              fontSize: "1rem",
              color: "#333",
              resize: "vertical",
            }}
          />

          <div style={{ marginTop: "1rem", display: "flex", alignItems: "center" }}>
            <button
              onClick={guardar}
              style={{
                background: "#10b981",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "0.6rem 1.2rem",
                cursor: "pointer",
                fontWeight: "500",
              }}
            >
              Guardar Receta Favorita
            </button>
            {msg && (
              <span
                style={{
                  marginLeft: "1rem",
                  color: msg.includes("Error") ? "#b91c1c" : "#047857",
                  fontWeight: "500",
                }}
              >
                {msg}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
