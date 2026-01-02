const { DataSource } = require('typeorm');
const mysql = require('mysql2/promise');
require('dotenv').config();

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'inventory_db'
};

const AppDataSource = new DataSource({
  type: 'mysql',
  ...config,
  synchronize: process.env.NODE_ENV !== 'production',
  logging: false,
  entities: [__dirname + '/../entities/*.js']
});

const pool = mysql.createPool({
  ...config,
  user: config.username,
  connectionLimit: 10
});

module.exports = { AppDataSource, pool };