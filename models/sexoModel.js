import pool from '../db/conection';

const SexoModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM sexo');
    return rows;
  },
  create: async (NOMBRE_SEXO) => {
    const [result] = await pool.query('INSERT INTO sexo (NOMBRE_SEXO) VALUES (?)', [NOMBRE_SEXO]);
    return result;
  },
  update: async (ID_SEXO, NOMBRE_SEXO) => {
    const [result] = await pool.query('UPDATE sexo SET NOMBRE_SEXO = ? WHERE ID_SEXO = ?', [NOMBRE_SEXO, ID_SEXO]);
    return result;
  },
  delete: async (ID_SEXO) => {
    const [result] = await pool.query('DELETE FROM sexo WHERE ID_SEXO = ?', [ID_SEXO]);
    return result;
  }
};

export default SexoModel;