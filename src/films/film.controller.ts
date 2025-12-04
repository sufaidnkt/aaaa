import { Request, Response, NextFunction } from 'express';
import { FilmService } from './film.service';
import { CreateFilmDto } from './dto/create-film.dto';
import { QueryFilmDto } from './dto/query-film.dto';
import { yearsSinceRelease } from '../utils/date.utils';
import { Film } from './film.interface';

export class FilmController {
    constructor(private readonly filmService: FilmService) { }

    getFilms = (req: Request, res: Response, next: NextFunction) => {
        try {
            const query = req.query as any as QueryFilmDto;
            const result = this.filmService.findAll(query);

            const filmsDto = result.films.map((film: Film) => ({
                ...film,
                yearsSinceRelease: yearsSinceRelease(film.releaseDate),
            }));

            const highest = result.statistics.highestRatedFilm
                ? {
                    ...result.statistics.highestRatedFilm,
                    yearsSinceRelease: yearsSinceRelease(
                        result.statistics.highestRatedFilm.releaseDate,
                    ),
                }
                : null;

            const lowest = result.statistics.lowestRatedFilm
                ? {
                    ...result.statistics.lowestRatedFilm,
                    yearsSinceRelease: yearsSinceRelease(
                        result.statistics.lowestRatedFilm.releaseDate,
                    ),
                }
                : null;

            const average = result.statistics.averageRatedFilm
                ? {
                    ...result.statistics.averageRatedFilm,
                    yearsSinceRelease: yearsSinceRelease(
                        result.statistics.averageRatedFilm.releaseDate,
                    ),
                }
                : null;

            res.json({
                films: filmsDto,
                pagination: result.pagination,
                statistics: {
                    highestRatedFilm: highest,
                    lowestRatedFilm: lowest,
                    averageRatedFilm: average,
                    totalBoxOffice: result.statistics.totalBoxOffice,
                },
            });
        } catch (err) {
            next(err);
        }
    };

    createFilm = (req: Request, res: Response, next: NextFunction) => {
        try {
            const dto = req.body as CreateFilmDto;
            const film = this.filmService.create(dto);

            res.status(201).json({
                ...film,
                yearsSinceRelease: yearsSinceRelease(film.releaseDate),
            });
        } catch (err) {
            next(err);
        }
    };
}
