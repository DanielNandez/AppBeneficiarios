"use client";
import { useState, useEffect } from "react";
import styles from "../localidades/styles.module.css";

export default function SisbenPage() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    fetch("/api/sisben")
      .then((res) => res.json())
      .then((data) => setLista(data));
  }, []);

  return (
    <div className={styles.container}>
      <h1>Consulta de Sisben</h1>
      <div>
        {Array.isArray(lista) ? (
          lista.map((item) => (
            <div key={item.ID_SISBEN} className={styles.card}>
              <strong>ID: {item.ID_SISBEN}</strong> - {item.NOMBRE_SISBEN}
            </div>
          ))
        ) : (
          <p>Cargando...</p>
        )}
      </div>
    </div>
  );
}
