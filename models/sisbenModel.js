import pool from '../db/conection';

const SisbenModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM sisben');
    return rows;
  }
};

export default SisbenModel;