"use client";
import { useState, useEffect } from "react";
import styles from "../localidades/styles.module.css";

export default function InstitucionPage() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    fetch("/api/institucion")
      .then((res) => res.json())
      .then((data) => setLista(data));
  }, []);

  return (
    <div className={styles.container}>
      <h1>Consulta de Instituciones</h1>
      <div>
        {Array.isArray(lista) ? (
          lista.map((item) => (
            <div key={item.ID_INSTITUCION} className={styles.card}>
              <strong>ID: {item.ID_INSTITUCION}</strong> -{" "}
              {item.NOMBRE_INSTITUCION}
            </div>
          ))
        ) : (
          <p>Cargando...</p>
        )}
      </div>
    </div>
  );
}
