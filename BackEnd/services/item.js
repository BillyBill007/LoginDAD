const db = require('./db');
const helper = require('../helper');

// Obtener todos los items
async function getData() {
  try {
    const rows = await db.query(`SELECT * FROM coleccion`);
    const data = helper.emptyOrRows(rows);
    return { success: true, data }; // siempre devolvemos { data: [...] }
  } catch (err) {
    console.error('Error obteniendo items:', err.message);
    return { success: false, data: [], message: err.message };
  }
}

// Insertar un item
async function insertData(req) {
  try {
    const { nombre, marca, tipo, precio } = req.body; // ahora usamos POST con JSON

    const result = await db.query(
      `INSERT INTO coleccion (nombre, marca, tipo, precio) VALUES (?, ?, ?, ?)`,
      [nombre, marca, tipo, precio]
    );

    return { success: result.affectedRows > 0 };
  } catch (err) {
    console.error('Error insertando item:', err.message);
    return { success: false, message: err.message };
  }
}

// Eliminar item
async function deleteData(req) {
  try {
    const { id } = req.query; // DELETE puede usar query param
    if (!id) return { success: false, message: 'No se proporcionó ID' };

    const result = await db.query(`DELETE FROM coleccion WHERE id = ?`, [id]);
    return { success: result.affectedRows > 0 };
  } catch (err) {
    console.error('Error eliminando item:', err.message);
    return { success: false, message: err.message };
  }
}

module.exports = {
  getData,
  insertData,
  deleteData,
};
