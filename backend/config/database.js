const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Cambia por tu password de MySQL
    database: 'vacunaapp'
});

connection.connect((err) => {
    if (err) {
        console.error('❌ Error conectando a la base de datos:', err);
        return;
    }
    console.log('✅ Conectado a MySQL - VacunaApp');
});

module.exports = connection;