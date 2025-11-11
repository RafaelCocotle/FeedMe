// src/components/LoginForm.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function LoginForm({ onLogin }) {
  const [nombre, setNombre] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [error, setError] = useState(null);
  const nav = useNavigate();

  // Evita que el body tenga márgenes que alteren la posición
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
    setError(null);
    try {
      const res = await api.post("/api/usuarios/login", { nombre, contraseña });
      const user = res.data.user;
      onLogin(user);
      nav("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Error al iniciar sesión");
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
          Inicia sesión para continuar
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
            Entrar
          </button>

          {error && (
            <div
              style={{
                color: "#b91c1c",
                background: "#fee2e2",
                borderRadius: "0.5rem",
                padding: "0.5rem",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}
        </form>

        <p style={{ marginTop: "1.5rem", color: "#475569", fontSize: "0.95rem" }}>
          ¿No tienes cuenta?{" "}
          <Link
            to="/register"
            style={{
              color: "#2563eb",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  );
}

