import app from "#app";
import db from "#db/client";

const PORT = process.env.PORT ?? 3000;

await db.connect();

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}...`);
});

const express = require("express");
const server = express();
const cors = require("cors");

server.use(express.json());
server.use(cors());
