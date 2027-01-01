require("dotenv").config();

const { Client } = require("pg");

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 10000,
});

async function testConnection() {
  try {
    await client.connect();
    console.log("Database connected successfully!");
  } catch (error) {
    console.error("Error code:", error.code);
    console.error("Error message:", error.message);
  } finally {
    await client.end();
  }
}

testConnection();