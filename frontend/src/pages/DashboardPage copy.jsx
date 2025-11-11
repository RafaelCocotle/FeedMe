// src/pages/DashboardPage.jsx
import React from "react";
import Utensilios from "../components/Utensilios";
import Recetas from "../components/Recetas";

export default function DashboardPage({ user, onLogout }) {
  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>FeedMe</h1>
        <div>
          <span style={{ marginRight: 12 }}>Hola, {user.nombre}</span>
          <button onClick={onLogout}>Cerrar sesión</button>
        </div>
      </header>

      <main style={{ marginTop: 20 }}>
        <section style={{ marginBottom: 24 }}>
          <Recetas user={user} />
        </section>
        <section style={{ marginBottom: 24 }}>
          <Utensilios user={user} />
        </section>
      </main>
    </div>
  );
}
