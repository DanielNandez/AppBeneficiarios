"use client";
import { useState, useEffect } from "react";
import styles from "../localidades/styles.module.css";

export default function ConvocatoriaPage() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    fetch("/api/convocatoria")
      .then((res) => res.json())
      .then((data) => setLista(data));
  }, []);

  return (
    <div className={styles.container}>
      <h1>Consulta de Convocatorias</h1>
      <div>
        {Array.isArray(lista) ? (
          lista.map((item) => (
            <div key={item.ID_CONVOCATORIA} className={styles.card}>
              <strong>ID: {item.ID_CONVOCATORIA}</strong> -{" "}
              {item.NOMBRE_CONVOCATORIA}
            </div>
          ))
        ) : (
          <p>Cargando...</p>
        )}
      </div>
    </div>
  );
}
