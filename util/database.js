let mysql;

try {
  mysql = require("mysql2");
} catch (error) {
  mysql = require("mysql");
}

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "node_complete_guide",
  password: "1234567890",
});

module.exports = typeof pool.promise === "function" ? pool.promise() : pool;
