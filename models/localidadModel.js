// models/localidadModel.js
import pool from '../db/conection';

const LocalidadModel = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM localidad");
    return rows;
  },

  create: async (ID_LOCALIDAD, NOMBRE_LOCALIDAD) => {
    const query =
      "INSERT INTO localidad (ID_LOCALIDAD, NOMBRE_LOCALIDAD) VALUES (?, ?)";
    const [result] = await pool.query(query, [ID_LOCALIDAD, NOMBRE_LOCALIDAD]);
    return result;
  },

  update: async (ID_LOCALIDAD, NOMBRE_LOCALIDAD) => {
    const query =
      "UPDATE localidad SET NOMBRE_LOCALIDAD = ? WHERE ID_LOCALIDAD = ?";
    const [result] = await pool.query(query, [NOMBRE_LOCALIDAD, ID_LOCALIDAD]);
    return result;
  },

  delete: async (ID_LOCALIDAD) => {
    const query = "DELETE FROM localidad WHERE ID_LOCALIDAD = ?";
    const [result] = await pool.query(query, [ID_LOCALIDAD]);
    return result;
  },
};

export default LocalidadModel;
