import React, { useState } from "react";
import Utensilios from "../components/Utensilios";
import Recetas from "../components/Recetas";

export default function DashboardPage({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("recetas");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e2e8f0, #f8fafc)",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center", // ✅ centra todo horizontalmente
      }}
    >
      {/* Header */}
      <header
        style={{
          background: "#1e293b",
          color: "#f8fafc",
          padding: "1rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "1000px", // ✅ limita ancho máximo del header
          borderRadius: "0 0 1rem 1rem",
          marginBottom: "1.5rem",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "1.6rem" }}>🍽️ FeedMe</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ fontSize: "1rem" }}>
            Hola, <strong>{user.nombre}</strong>
          </span>
          <button
            onClick={onLogout}
            style={{
              background: "#ef4444",
              color: "#fff",
              border: "none",
              padding: "0.6rem 1rem",
              borderRadius: "0.5rem",
              cursor: "pointer",
              fontWeight: "bold",
            }}
            onMouseOver={(e) => (e.target.style.background = "#dc2626")}
            onMouseOut={(e) => (e.target.style.background = "#ef4444")}
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          width: "100%",
          maxWidth: "900px",
        }}
      >
        <button
          onClick={() => setActiveTab("recetas")}
          style={{
            padding: "0.8rem 1.5rem",
            borderRadius: "0.5rem",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
            background: activeTab === "recetas" ? "#2563eb" : "#cbd5e1",
            color: activeTab === "recetas" ? "#fff" : "#1e293b",
            boxShadow:
              activeTab === "recetas"
                ? "0 4px 10px rgba(37, 99, 235, 0.3)"
                : "none",
            transition: "all 0.2s ease",
            flex: 1,
          }}
        >
          Generador de Recetas
        </button>

        <button
          onClick={() => setActiveTab("utensilios")}
          style={{
            padding: "0.8rem 1.5rem",
            borderRadius: "0.5rem",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
            background: activeTab === "utensilios" ? "#2563eb" : "#cbd5e1",
            color: activeTab === "utensilios" ? "#fff" : "#1e293b",
            boxShadow:
              activeTab === "utensilios"
                ? "0 4px 10px rgba(37, 99, 235, 0.3)"
                : "none",
            transition: "all 0.2s ease",
            flex: 1,
          }}
        >
          Mi Cocina
        </button>
      </div>

      {/* Content */}
      <main
        style={{
          flexGrow: 1,
          width: "100%",
          maxWidth: "900px",
          background: "#fff",
          borderRadius: "1rem",
          boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
          padding: "2rem",
          marginTop: "1.5rem",
          marginBottom: "2rem",
        }}
      >
        {activeTab === "recetas" && <Recetas user={user} />}
        {activeTab === "utensilios" && <Utensilios user={user} />}
      </main>
    </div>
  );
}
