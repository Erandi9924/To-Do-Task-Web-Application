import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const pool = mysql.createPool({
  host: process.env.localhost,
  user: process.env.root,
  password: process.env.erandi199,
  database: process.env.todo-app,
});

export default pool;
