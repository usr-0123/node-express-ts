import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './env';

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Node Express TS API',
      version: env.version,
      description: 'API documentation for Node Express TypeScript project',
    },
    servers: [
      {
        url: `/api/${env.version}`,
        description: 'Versioned API',
      },
    ],
  },

  apis: [
    'src/api/**/*.routes.ts',
    'src/api/**/*.controller.ts',
    'src/api/**/*.types.ts',
  ],
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);
