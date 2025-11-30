const db = require('./db');
const helper = require('../helper');

async function getUserData(user, password) {

    // Consulta SQL segura usando parámetros (?)
    const rows = await db.query(
        `SELECT nombre, rol 
         FROM usuarios 
         WHERE login = ? AND password = ?`,
        [user, password]
    );

    const data = helper.emptyOrRows(rows);

    // Si no encuentra usuario, devolver null
    if (data.length === 0) {
        return { success: false, message: "Usuario o contraseña incorrectos" };
    }

    // Usuario encontrado
    return {
        success: true,
        user: data[0]  // {nombre: "...", rol: "..."}
    };
}

module.exports = {
    getUserData
};
