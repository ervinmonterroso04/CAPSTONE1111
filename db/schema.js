import fs from "node:fs";
import db from "#db/client";

// runs schema.sql using DATABASE_URL from .env (so you don't need psql)
const sql = fs.readFileSync("db/schema.sql", "utf8");

await db.connect();
await db.query(sql);
await db.end();
console.log("Tables created.");
