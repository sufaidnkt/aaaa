import { Router } from 'express';
import { FilmController } from './film.controller';
import { FilmService } from './film.service';
import { validateDto } from '../common/middleware/validation.middleware';
import { CreateFilmDto } from './dto/create-film.dto';
import { QueryFilmDto } from './dto/query-film.dto';

const filmService = new FilmService();
const filmController = new FilmController(filmService);
export const filmServiceInstance = filmService; // to use for startup data load

const router = Router();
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
router.get(
    '/',
    validateDto(QueryFilmDto, 'query'),
    filmController.getFilms,
);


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

router.post(
    '/',
    validateDto(CreateFilmDto, 'body'),
    filmController.createFilm,
);

export default router;
