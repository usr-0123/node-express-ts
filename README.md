This project is a **clean, modern, production-grade Node.js + Express + TypeScript template**, with **standardized naming**, **clear architecture**, and **best practices** baked in.

This is the kind of template that can be **reused for every API build**.

---

# 1. High-Level Principles (What This Template Enforces)

✔ Clear separation of concerns
✔ Versioned APIs
✔ Domain-based structure
✔ Strict TypeScript
✔ Centralized config
✔ Production-safe logging
✔ Easy testing & scaling

---

# 2. Folder Structure (Recommended)

```
node-express-ts-api/
├── src/
│   ├── app.ts                # Express app config
│   ├── server.ts             # Server startup
│   ├── config/
│   │   ├── env.ts            # Environment variables
│   │   ├── logger.ts         # Logger config
│   │   ├── swagger.ts        # Swagger setup
│   │   └── version.ts        # API version
│   ├── api/
│   │   └── v1/
│   │       ├── index.ts      # v1 router
│   │       └── health/
│   │           ├── health.routes.ts
│   │           ├── health.controller.ts
│   │           ├── health.service.ts
│   │           └── health.types.ts
│   ├── middleware/
│   │   ├── error.middleware.ts
│   │   └── request-logger.middleware.ts
│   ├── utils/
│   │   └── response.ts
│   ├── types/
│   │   └── express.d.ts
│   └── tests/
│       └── health.test.ts
├── .env.example
├── package.json
├── tsconfig.json
├── nodemon.json
└── README.md
```

---

# 3. Naming Standards (VERY IMPORTANT)

## Files

```
kebab-case + role suffix
```

Examples:

```
health.routes.ts
health.controller.ts
health.service.ts
error.middleware.ts
```

## Functions

```
camelCase + verb-based
```

Examples:

```ts
checkHealth()
getStatus()
createUser()
```

## Classes (if used)

```
PascalCase
```

```ts
class HealthService {}
```

---

# 4. Core Setup Files

---

## `src/config/env.ts`

```ts
import dotenv from "dotenv";

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.API_PORT) || 8000,
  apiVersion: process.env.API_VERSION || "v1",
  logLevel: process.env.LOG_LEVEL || "info",
};
```

---

## `src/config/logger.ts`

```ts
import pino from "pino";

const isProd = process.env.NODE_ENV === "production";

export const logger = pino(
  { level: process.env.LOG_LEVEL || "info" },
  isProd
    ? undefined
    : pino.transport({
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "HH:MM:ss",
          ignore: "pid,hostname",
        },
      })
);
```

---

## `src/app.ts`

```ts
import express from "express";
import cors from "cors";
import v1Routes from "./api/v1";
import { env } from "./config/env";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(express.json());
app.use(cors());

app.use(`/api/${env.apiVersion}`, v1Routes);

app.use(errorHandler);

export default app;
```

---

## `src/server.ts`

```ts
import http from "http";
import app from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";

const server = http.createServer(app);

server.listen(env.port, () => {
  logger.info(`🚀 API running on port ${env.port}`);
});

server.on("error", (err) => {
  logger.error(err);
  process.exit(1);
});
```

---

# 5. API Version Router

## `src/api/v1/index.ts`

```ts
import { Router } from "express";
import healthRoutes from "./health/health.routes";

const router = Router();

router.use("/health", healthRoutes);

export default router;
```

---

# 6. Health Module (Example)

## `health.routes.ts`

```ts
import { Router } from "express";
import { checkHealth } from "./health.controller";

const router = Router();

router.get("/", checkHealth);

export default router;
```

---

## `health.controller.ts`

```ts
import { Request, Response } from "express";
import { getHealthStatus } from "./health.service";

export const checkHealth = (_req: Request, res: Response) => {
  res.status(200).json(getHealthStatus());
};
```

---

## `health.service.ts`

```ts
export const getHealthStatus = () => ({
  status: "UP",
  uptime: process.uptime(),
  timestamp: new Date().toISOString(),
});
```

---

## `health.types.ts`

```ts
export interface HealthStatus {
  status: string;
  uptime: number;
  timestamp: string;
}
```

---

# 7. Error Handling Middleware

## `error.middleware.ts`

```ts
import { Request, Response, NextFunction } from "express";
import { logger } from "../config/logger";

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  logger.error(err);

  res.status(500).json({
    error: true,
    message: err.message || "Internal Server Error",
  });
};
```

## request-logger.middleware.ts — HTTP Request Logging
### Purpose
| Log every incoming HTTP request in a structured, consistent way

This is not the same as app logs.

### Why This Is Important
Without request logging:
- Debugging is hard
- You don’t know who hit what endpoint
- You can’t trace errors back to requests

### What It Typically Logs
- HTTP method
- URL
- Status code
- Response time
- Request ID (optional)
- Client IP

### Example: `request-logger.middleware.ts`

```ts
import { Request, Response, NextFunction } from "express";
import { logger } from "../config/logger";

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;

    logger.info({
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
    }, "HTTP Request");
  });

  next();
};
```

### How It’s Used
`app.ts`

```ts
import { requestLogger } from "./middleware/request-logger.middleware";

app.use(requestLogger);
```

### When You NEED It
- APIs with multiple routes
- Production systems
- Debugging latency issues
- Auditing and monitoring

### When You DON’T Need It
- Tiny demo apps
- One-off scripts

### Summary (request-logger.middleware.ts)
|Question|Answer|
|--------|------|
|Is it mandatory?|No|
|Is it useful?|Very|
|Industry standard?|Yes|
|Alternative|`pino-http`|

---

## Recommended Alternative (Even Better)
Instead of writing your own request logger:

Use `pino-http`

```bash
npm install pino-http
```

```ts
import pinoHttp from "pino-http";
import { logger } from "./config/logger";

app.use(pinoHttp({ logger }));
```

```
✔ Faster
✔ Cleaner
✔ Request IDs
✔ Error binding
```

# 8. TypeScript Config (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  }
}
```

## `express.d.ts` — Type Augmentation
### Purpose
Extends Express types globally

TypeScript does not know about custom properties you attach to req, res, or req.user unless you tell it.

### When You NEED express.d.ts

You need it only if you add custom properties to Request, e.g.:

```ts
req.user
req.requestId
req.tenantId
req.auth
```

Without this file, TypeScript will throw errors like:

```nginx
Property 'user' does not exist on type 'Request'
```

### What express.d.ts Does

It augments the existing Express types.

Example: `src/types/express.d.ts`

```ts
import "express";

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
      user?: {
        id: string;
        email: string;
      };
    }
  }
}
```

Now this is valid everywhere:

```ts
req.user?.email;
req.requestId;
```

### Where It’s Used
```txt
src/
├── types/
│   └── express.d.ts
```

Automatically picked up by TypeScript if included in tsconfig.json.

## When You DON’T Need It

- If you never add custom fields to req
- If you pass everything via locals or parameters

## Summary (express.d.ts)
|Question| Answer|
|--------|-------|
|Is it mandatory? |	No |
|When needed?	| Auth, tracing, multitenancy |
|What problem it solves? | TS errors on req.customProp |
|Industry standard?	| Yes |

---

# 9. package.json

```json
{
  "name": "node-express-ts-api",
  "type": "module",
  "scripts": {
    "dev": "nodemon",
    "build": "tsc",
    "start": "node dist/server.js"
  },
  "dependencies": {
    "express": "^4.19.0",
    "cors": "^2.8.5",
    "pino": "^9.0.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "nodemon": "^3.0.0",
    "@types/express": "^4.17.21"
  }
}
```

---

# 10. nodemon.json

```json
{
  "watch": ["src"],
  "ext": "ts",
  "exec": "ts-node src/server.ts"
}
```

---

# 11. Why This Template Is Solid

✔ Scales cleanly
✔ Easy to test
✔ Easy to version
✔ Production-ready
✔ Matches Express & Node docs
✔ Works with Docker/K8s