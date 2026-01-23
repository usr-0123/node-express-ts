import express from "express";
import cors from "cors";
import v1Routes from "./api/v1";
import { env } from "./config/env";
import { errorHandler } from "./middleware/error.middleware";
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';

const app = express();

app.use(express.json());

app.use(cors());


app.use(
    '/docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
        explorer: true,
    })
);

app.use(`/api/${env.version}`, v1Routes);

app.use(errorHandler);

export default app;