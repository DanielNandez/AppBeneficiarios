'use client';
import { useState, useEffect } from 'react';
import styles from '../localidades/styles.module.css';

export default function SexoCrud() {
  const [lista, setLista] = useState([]);
  const [nombre, setNombre] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  const fetchData = async () => {
    const res = await fetch('/api/sexo');
    const data = await res.json();
    setLista(data);
  };

  useEffect(() => { fetchData(); }, []);

  const guardar = async (e) => {
    e.preventDefault();
    if (editandoId) {
      await fetch(`/api/sexo/${editandoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ NOMBRE_SEXO: nombre })
      });
      setEditandoId(null);
    } else {
      await fetch('/api/sexo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ NOMBRE_SEXO: nombre })
      });
    }
    setNombre('');
    fetchData();
  };

  const borrar = async (id) => {
    await fetch(`/api/sexo/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const prepararEdicion = (item) => {
    setNombre(item.NOMBRE_SEXO);
    setEditandoId(item.ID_SEXO);
  };

  return (
    <div className={styles.container}>
      <h1>Gestión de Sexo (CRUD)</h1>
      <form onSubmit={guardar} className={styles.form}>
        <input
          className={styles.input} type="text" placeholder="Nombre (Ej. HOMBRE)"
          value={nombre} onChange={(e) => setNombre(e.target.value)} required
        />
        <button type="submit" className={styles.button}>
          {editandoId ? 'Actualizar' : 'Crear'}
        </button>
      </form>
      <div>
        {Array.isArray(lista) ? lista.map((item) => (
          <div key={item.ID_SEXO} className={styles.card}>
            <strong>ID: {item.ID_SEXO}</strong> - {item.NOMBRE_SEXO}
            <button className={styles.button} onClick={() => prepararEdicion(item)}>Editar</button>
            <button className={`${styles.button} ${styles.buttonDelete}`} onClick={() => borrar(item.ID_SEXO)}>Borrar</button>
          </div>
        )) : <p>Cargando...</p>}
      </div>
    </div>
  );
}