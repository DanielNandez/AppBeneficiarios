import pool from '../db/conection';

const ConvocatoriaModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM convocatoria');
    return rows;
  }
};

export default ConvocatoriaModel;