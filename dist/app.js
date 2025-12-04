"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initApp = initApp;
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const film_routes_1 = __importStar(require("./films/film.routes"));
const logger_middleware_1 = require("./common/middleware/logger.middleware");
const error_middleware_1 = require("./common/middleware/error.middleware");
const swagger_1 = require("./swagger/swagger");
const app = (0, express_1.default)();
// Middlewares
app.use(body_parser_1.default.json());
app.use(logger_middleware_1.loggerMiddleware);
// Routes
app.use('/api/films', film_routes_1.default);
// Error handling (last)
app.use(error_middleware_1.errorMiddleware);
app.use('/api-docs', swagger_1.swaggerUiMiddleware.serve, swagger_1.swaggerUiMiddleware.setup(swagger_1.swaggerSpec));
// Load initial data before exporting app
async function initApp() {
    await film_routes_1.filmServiceInstance.loadInitialData();
    return app;
}
