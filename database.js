const sqlite3 = require('sqlite3').verbose();

// Connect to the database (will create if doesn't exist)
const db = new sqlite3.Database(
  './myDataBase.sqlite',
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  (err) => {
    if (err) {
      console.error(err.message);
    } else {
      console.log('Connected to the SQLite DB.');

      // Create users table if it doesn't exist
      db.run(
        `CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          address TEXT
        )`,
        (err) => {
          if (err) {
            console.error(err.message);
          } else {
            // Insert initial users only if table is empty
            db.get('SELECT COUNT(*) as count FROM users', (err, row) => {
              if (err) {
                console.error(err.message);
              } else if (row.count === 0) {
                const users = ['Bob', 'Alice', 'Charlie'];
                users.forEach((name) => {
                  db.run(`INSERT INTO users (name) VALUES (?)`, [name]);
                });
              }
            });
          }
        }
      );
    }
  }
);

module.exports = db;