
const { Client } = require('pg');

const db = new Client({
  host: 'db',
  port: 5432,
  user: 'postgres',
  password: 'postgres',
  database: 'mydb'
});

db.connect()
  .then(() => {
    console.log('Connected to PostgreSQL');
    return db.end();
  })
  .catch((err) => {
    console.log('Database connection error:', err.message);
    process.exit(1);
  });
