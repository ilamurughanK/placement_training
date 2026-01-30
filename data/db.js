const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',   // ✅ FIXED
    user: 'root',
    password: 'LogeVisv@123',
    database: 'demo_kec3'
});

connection.connect((err) => {
    if (err) {
        console.error('❌ Error connecting to database:', err.message);
        return;
    }
    console.log('✅ Connected to database successfully');
});

module.exports = connection;
