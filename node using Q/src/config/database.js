const mysql = require('mysql');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '12345',
  database: 'nodetest'
});

con.connect((err) => {
  if (err) {
    console.log('Database connection error');
  } else {
    console.log('Database connected');
  }
});

module.exports = con;