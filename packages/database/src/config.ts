import type { PoolConfig } from "pg";
// Read an environment variable and check that it has a value
function getRequiredEnv(name: string): string {
    const value = process.env[name];
    if(value === undefined || value.trim() === "") {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}
// Read and validate PostgreSQL port
function getDatabasePort(name: string): number {
    const value = getRequiredEnv(name);
    const port = Number(value);
    if(!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error("POSTGRES PORT must be an integer between 1 and 65535");
    }
    return port;
}
export function getDatabaseConfig(): PoolConfig {
    return {
        host: getRequiredEnv("POSTGRES_HOST"),
        port: getDatabasePort("POSTGRES_PORT"),
        user: getRequiredEnv("POSTGRES_USER"),
        password: getRequiredEnv("POSTGRES_PASSWORD"),
        database: getRequiredEnv("POSTGRES_DB")
    };
}