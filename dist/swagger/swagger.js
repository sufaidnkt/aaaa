"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerUiMiddleware = exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Film Catalog API - Express + TypeScript',
            version: '1.0.0',
            description: 'REST API for managing a film catalog with pagination, filtering, sorting, and statistics',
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
exports.swaggerSpec = (0, swagger_jsdoc_1.default)(options);
exports.swaggerUiMiddleware = swagger_ui_express_1.default;
