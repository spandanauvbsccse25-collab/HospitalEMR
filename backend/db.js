require("dotenv").config();
const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'poorvi@123',
  database: 'hospital_emr'
});

connection.connect(err => {
  if (err) {
    console.log('Database connection failed:', err.message);
  } else {
    console.log('Connected to MySQL');
  }
});

module.exports = connection;
