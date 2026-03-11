import { config as loadEnv } from "dotenv";

loadEnv();

type AppConfig = {
  port: number;
  clientOrigin: string;
};

function readRequiredString(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function readPort(name: string, fallback: string): number {
  const rawValue = readRequiredString(name, fallback);
  const port = Number(rawValue);

  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`Environment variable ${name} must be a positive integer`);
  }

  return port;
}

export function getAppConfig(): AppConfig {
  return {
    port: readPort("PORT", "4000"),
    clientOrigin: readRequiredString("CLIENT_ORIGIN", "http://localhost:5173"),
  };
}
