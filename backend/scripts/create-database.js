/**
 * Создаёт целевую БД из DATABASE_URL, если её ещё нет.
 * Подключается к системной БД `postgres` на том же хосте/порту.
 */
const path = require("path");
const dotenv = require("dotenv");
const { Client } = require("pg");

dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@localhost:5432/kl_wave_miniapp";

const lastSlash = databaseUrl.lastIndexOf("/");
const baseUrl = databaseUrl.slice(0, lastSlash);
const dbName = databaseUrl.slice(lastSlash + 1).split("?")[0];
const adminUrl = `${baseUrl}/postgres`;

async function main() {
  const client = new Client({ connectionString: adminUrl });

  await client.connect();

  const { rows } = await client.query(
    "SELECT 1 FROM pg_database WHERE datname = $1",
    [dbName],
  );

  if (rows.length === 0) {
    const safe = dbName.replace(/"/g, '""');
    await client.query(`CREATE DATABASE "${safe}"`);
    console.log("Создана база данных:", dbName);
  } else {
    console.log("База уже существует:", dbName);
  }

  await client.end();
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
