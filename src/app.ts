import 'reflect-metadata';
import express from 'express';
import bodyParser from 'body-parser';
import filmRoutes, { filmServiceInstance } from './films/film.routes';
import { loggerMiddleware } from './common/middleware/logger.middleware';
import { errorMiddleware } from './common/middleware/error.middleware';
import { swaggerSpec, swaggerUiMiddleware } from './swagger/swagger';


const app = express();

// Middlewares
app.use(bodyParser.json());
app.use(loggerMiddleware);

// Routes
app.use('/api/films', filmRoutes);

// Error handling (last)
app.use(errorMiddleware);
app.use('/api-docs', swaggerUiMiddleware.serve, swaggerUiMiddleware.setup(swaggerSpec));


// Load initial data before exporting app
export async function initApp() {
    await filmServiceInstance.loadInitialData();
    return app;
}
