import dotenv from "dotenv";

dotenv.config();

export const env = {
    environment: process.env.NODE_ENV || "development",
    port: Number(process.env.API_PORT) || 8000,
    version: process.env.API_VERSION || "v1",
};