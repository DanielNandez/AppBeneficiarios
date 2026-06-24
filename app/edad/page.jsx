'use client';
import { useState, useEffect } from 'react';
import styles from '../localidades/styles.module.css';

export default function EdadCrud() {
  const [lista, setLista] = useState([]);
  const [nombre, setNombre] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  const fetchData = async () => {
    const res = await fetch('/api/edad');
    const data = await res.json();
    setLista(data);
  };

  useEffect(() => { fetchData(); }, []);

  const guardar = async (e) => {
    e.preventDefault();
    if (editandoId) {
      await fetch(`/api/edad/${editandoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ NOMBRE_EDAD: nombre })
      });
      setEditandoId(null);
    } else {
      await fetch('/api/edad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ NOMBRE_EDAD: nombre })
      });
    }
    setNombre('');
    fetchData();
  };

  const borrar = async (id) => {
    await fetch(`/api/edad/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const prepararEdicion = (item) => {
    setNombre(item.NOMBRE_EDAD);
    setEditandoId(item.ID_EDAD);
  };

  return (
    <div className={styles.container}>
      <h1>Gestión de Edad (CRUD)</h1>
      <form onSubmit={guardar} className={styles.form}>
        <input
          className={styles.input} type="text" placeholder="Nombre (Ej. 18-21 AÑOS)"
          value={nombre} onChange={(e) => setNombre(e.target.value)} required
        />
        <button type="submit" className={styles.button}>
          {editandoId ? 'Actualizar' : 'Crear'}
        </button>
      </form>
      <div>
        {Array.isArray(lista) ? lista.map((item) => (
          <div key={item.ID_EDAD} className={styles.card}>
            <strong>ID: {item.ID_EDAD}</strong> - {item.NOMBRE_EDAD}
            <button className={styles.button} onClick={() => prepararEdicion(item)}>Editar</button>
            <button className={`${styles.button} ${styles.buttonDelete}`} onClick={() => borrar(item.ID_EDAD)}>Borrar</button>
          </div>
        )) : <p>Cargando...</p>}
      </div>
    </div>
  );
}