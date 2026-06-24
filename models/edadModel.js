import pool from '../db/conection';

const EdadModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM edad');
    return rows;
  },
  create: async (NOMBRE_EDAD) => {
    const [result] = await pool.query('INSERT INTO edad (NOMBRE_EDAD) VALUES (?)', [NOMBRE_EDAD]);
    return result;
  },
  update: async (ID_EDAD, NOMBRE_EDAD) => {
    const [result] = await pool.query('UPDATE edad SET NOMBRE_EDAD = ? WHERE ID_EDAD = ?', [NOMBRE_EDAD, ID_EDAD]);
    return result;
  },
  delete: async (ID_EDAD) => {
    const [result] = await pool.query('DELETE FROM edad WHERE ID_EDAD = ?', [ID_EDAD]);
    return result;
  }
};

export default EdadModel;