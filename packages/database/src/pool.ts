import { Pool } from "pg";
import { getDatabaseConfig } from "./config.js";

const config = getDatabaseConfig();

export const pool = new Pool({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    database: config.database,
    max: 10, // Allow up to 10 connections in the pool
    idleTimeoutMillis: 30000, // Close connections unused for 30s
    connectionTimeoutMillis: 5000 // Wait up to 5s for a connection
});

pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL pool error", error.message);
});