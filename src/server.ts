import http from "http";
import app from "./app";
import { env } from "./config/env";
import { logger } from "./utils/logger";

const server = http.createServer(app);

server.listen(env.port, () => {
    logger.info(`API running on port ${env.port}`);
});

server.on("error", (err) => {
    logger.error(err);
    process.exit(1);
});