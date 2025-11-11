// src/components/RegisterForm.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function RegisterForm() {
  const [nombre, setNombre] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [sexo, setSexo] = useState("NA");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [msg, setMsg] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.height = "100vh";
    document.body.style.width = "100vw";
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.margin = "";
      document.body.style.overflow = "";
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      await api.post("/api/usuarios/", {
        nombre,
        contraseña,
        sexo,
        fecha_nacimiento: fechaNacimiento,
      });
      setMsg("✅ Usuario creado. Redirigiendo al inicio de sesión...");
      setTimeout(() => nav("/login"), 1200);
    } catch (err) {
      setMsg(err.response?.data?.error || "❌ Error al registrar");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #cbd5e1, #f8fafc)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "3rem 2.5rem",
          borderRadius: "1rem",
          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
          width: "100%",
          maxWidth: "420px",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "0.5rem", color: "#1e293b" }}>🍽️ FeedMe</h1>
        <p style={{ marginBottom: "1.5rem", color: "#475569" }}>
          Crea una nueva cuenta
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            textAlign: "left",
          }}
        >
          <div>
            <label style={{ fontSize: "0.9rem", color: "#475569" }}>
              Nombre de usuario
            </label>
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre"
              required
              style={{
                width: "100%",
                padding: "0.8rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                fontSize: "1rem",
                marginTop: "0.3rem",
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: "0.9rem", color: "#475569" }}>
              Contraseña
            </label>
            <input
              type="password"
              value={contraseña}
              onChange={(e) => setContraseña(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: "100%",
                padding: "0.8rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                fontSize: "1rem",
                marginTop: "0.3rem",
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: "0.9rem", color: "#475569" }}>Sexo</label>
            <select
              value={sexo}
              onChange={(e) => setSexo(e.target.value)}
              style={{
                width: "100%",
                padding: "0.8rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                fontSize: "1rem",
                marginTop: "0.3rem",
                backgroundColor: "#fff",
              }}
            >
              <option value="NA">No especificar</option>
              <option value="F">Femenino</option>
              <option value="M">Masculino</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: "0.9rem", color: "#475569" }}>
              Fecha de nacimiento
            </label>
            <input
              type="date"
              value={fechaNacimiento}
              onChange={(e) => setFechaNacimiento(e.target.value)}
              style={{
                width: "100%",
                padding: "0.8rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                fontSize: "1rem",
                marginTop: "0.3rem",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              background: "#2563eb",
              color: "#fff",
              padding: "0.8rem",
              border: "none",
              borderRadius: "0.5rem",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1rem",
              transition: "background 0.2s ease",
            }}
            onMouseOver={(e) => (e.target.style.background = "#1d4ed8")}
            onMouseOut={(e) => (e.target.style.background = "#2563eb")}
          >
            Crear cuenta
          </button>

          {msg && (
            <div
              style={{
                marginTop: "0.5rem",
                color: msg.includes("✅") ? "#166534" : "#b91c1c",
                background: msg.includes("✅") ? "#dcfce7" : "#fee2e2",
                borderRadius: "0.5rem",
                padding: "0.5rem",
                textAlign: "center",
              }}
            >
              {msg}
            </div>
          )}
        </form>

        <p style={{ marginTop: "1.5rem", color: "#475569", fontSize: "0.95rem" }}>
          ¿Ya tienes cuenta?{" "}
          <Link
            to="/login"
            style={{
              color: "#2563eb",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
