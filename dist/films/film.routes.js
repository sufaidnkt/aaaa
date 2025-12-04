"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filmServiceInstance = void 0;
const express_1 = require("express");
const film_controller_1 = require("./film.controller");
const film_service_1 = require("./film.service");
const validation_middleware_1 = require("../common/middleware/validation.middleware");
const create_film_dto_1 = require("./dto/create-film.dto");
const query_film_dto_1 = require("./dto/query-film.dto");
const filmService = new film_service_1.FilmService();
const filmController = new film_controller_1.FilmController(filmService);
exports.filmServiceInstance = filmService; // to use for startup data load
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   name: Films
 *   description: Film management API
 */
/**
 * @swagger
 * /films:
 *   get:
 *     summary: Get films list with pagination, filters, and sorting
 *     tags: [Films]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         required: false
 *         description: Page number (default 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         required: false
 *         description: Items per page (default 10)
 *       - in: query
 *         name: director
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter by director
 *     responses:
 *       200:
 *         description: Film list successfully fetched
 */
router.get('/', (0, validation_middleware_1.validateDto)(query_film_dto_1.QueryFilmDto, 'query'), filmController.getFilms);
/**
 * @swagger
 * /films:
 *   post:
 *     summary: Add a new film
 *     tags: [Films]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               director:
 *                 type: string
 *               producer:
 *                 type: string
 *               releaseDate:
 *                 type: string
 *                 format: date
 *               runningTime:
 *                 type: number
 *               rtScore:
 *                 type: number
 *               genre:
 *                 type: string
 *               boxOffice:
 *                 type: number
 *     responses:
 *       201:
 *         description: Film created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', (0, validation_middleware_1.validateDto)(create_film_dto_1.CreateFilmDto, 'body'), filmController.createFilm);
exports.default = router;
