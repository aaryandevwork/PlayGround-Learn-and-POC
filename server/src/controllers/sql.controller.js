
import pool from "../config/postgresql.db.js";

export const executeSQL = async (req, res) => {
  try {
    const { query } = req.body;

    const result = await pool.query(query);

    return res.status(200).json({
      success: true,
      rows: result.rows,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};