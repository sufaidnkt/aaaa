import swaggerJsdoc, { Options } from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options: Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Film Catalog API - Express + TypeScript',
            version: '1.0.0',
            description:
                'REST API for managing a film catalog with pagination, filtering, sorting, and statistics',
        },
        servers: [
            {
                url: 'http://localhost:3000/api',
                description: 'Local dev server',
            },
        ],
    },
    apis: ['src/films/*.ts'], // Scan for documented endpoints
};

export const swaggerSpec = swaggerJsdoc(options);
export const swaggerUiMiddleware = swaggerUi;

