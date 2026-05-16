const { Client } = require('pg');

const client = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'testdb',
    password: 'postgres',
    port: 5432,
});

client.connect()
.then(() => {
    console.log("Database connected successfully");
    client.end();
})
.catch(err => {
    console.error("Connection error", err);
});
