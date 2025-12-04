"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilmController = void 0;
const date_utils_1 = require("../utils/date.utils");
class FilmController {
    constructor(filmService) {
        this.filmService = filmService;
        this.getFilms = (req, res, next) => {
            try {
                const query = req.query;
                const result = this.filmService.findAll(query);
                const filmsDto = result.films.map((film) => ({
                    ...film,
                    yearsSinceRelease: (0, date_utils_1.yearsSinceRelease)(film.releaseDate),
                }));
                const highest = result.statistics.highestRatedFilm
                    ? {
                        ...result.statistics.highestRatedFilm,
                        yearsSinceRelease: (0, date_utils_1.yearsSinceRelease)(result.statistics.highestRatedFilm.releaseDate),
                    }
                    : null;
                const lowest = result.statistics.lowestRatedFilm
                    ? {
                        ...result.statistics.lowestRatedFilm,
                        yearsSinceRelease: (0, date_utils_1.yearsSinceRelease)(result.statistics.lowestRatedFilm.releaseDate),
                    }
                    : null;
                const average = result.statistics.averageRatedFilm
                    ? {
                        ...result.statistics.averageRatedFilm,
                        yearsSinceRelease: (0, date_utils_1.yearsSinceRelease)(result.statistics.averageRatedFilm.releaseDate),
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
            }
            catch (err) {
                next(err);
            }
        };
        this.createFilm = (req, res, next) => {
            try {
                const dto = req.body;
                const film = this.filmService.create(dto);
                res.status(201).json({
                    ...film,
                    yearsSinceRelease: (0, date_utils_1.yearsSinceRelease)(film.releaseDate),
                });
            }
            catch (err) {
                next(err);
            }
        };
    }
}
exports.FilmController = FilmController;
