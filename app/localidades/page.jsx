"use client";

import { useState, useEffect } from "react";
import styles from "./styles.module.css";

export default function LocalidadesCrud() {
  const [localidades, setLocalidades] = useState([]);
  const [codLocalidad, setCodLocalidad] = useState("");
  const [nombreLocalidad, setNombreLocalidad] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const fetchLocalidades = async () => {
    const res = await fetch("/api/localidades");
    const data = await res.json();
    setLocalidades(data);
  };

  useEffect(() => {
    fetchLocalidades();
  }, []);

  const borrarLocalidad = async (id) => {
    await fetch(`/api/localidades/${id}`, { method: "DELETE" });
    fetchLocalidades();
  };

  const prepararEdicion = (loc) => {
    setCodLocalidad(loc.ID_LOCALIDAD);
    setNombreLocalidad(loc.NOMBRE_LOCALIDAD);
    setEditandoId(loc.ID_LOCALIDAD);
  };

  const guardarLocalidad = async (e) => {
    e.preventDefault();
    if (editandoId) {
      await fetch(`/api/localidades/${editandoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ID_LOCALIDAD: codLocalidad,
          NOMBRE_LOCALIDAD: nombreLocalidad,
        }), // ← aquí
      });
      setEditandoId(null);
    } else {
      await fetch("/api/localidades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ID_LOCALIDAD: codLocalidad,
          NOMBRE_LOCALIDAD: nombreLocalidad,
        }), // ← y aquí
      });
    }
    setCodLocalidad("");
    setNombreLocalidad("");
    fetchLocalidades();
  };

  return (
    <div className={styles.container}>
      <h1>Gestión de Localidades (CRUD)</h1>
      <form onSubmit={guardarLocalidad} className={styles.form}>
        <input
          className={styles.input}
          type="text"
          placeholder="Código (Ej. 01)"
          value={codLocalidad}
          onChange={(e) => setCodLocalidad(e.target.value)}
          required
        />
        <input
          className={styles.input}
          type="text"
          placeholder="Nombre (Ej. Usaquén)"
          value={nombreLocalidad}
          onChange={(e) => setNombreLocalidad(e.target.value)}
          required
        />
        <button type="submit" className={styles.button}>
          {editandoId ? "Actualizar Localidad" : "Crear Localidad"}
        </button>
      </form>

      <div>
        {Array.isArray(localidades) ? (
          localidades.map((loc) => (
            <div key={loc.ID_LOCALIDAD} className={styles.card}>
              <strong>ID: {loc.ID_LOCALIDAD}</strong> - {loc.NOMBRE_LOCALIDAD}
              <button
                className={styles.button}
                onClick={() => prepararEdicion(loc)}
              >
                Editar
              </button>
              <button
                className={`${styles.button} ${styles.buttonDelete}`}
                onClick={() => borrarLocalidad(loc.ID_LOCALIDAD)}
              >
                Borrar
              </button>
            </div>
          ))
        ) : (
          <p>
            Cargando datos o hubo un error de conexión con la base de datos...
          </p>
        )}
      </div>
    </div>
  );
}
