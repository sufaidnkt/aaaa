import axios from 'axios';
import { v4 as uuid } from 'uuid';
import { Film } from './film.interface';
import { CreateFilmDto } from './dto/create-film.dto';
import { QueryFilmDto } from './dto/query-film.dto';
import { isValidPastOrToday, yearToFullDate } from '../utils/date.utils';

interface StudioGhibliFilm {
    id: string;
    title: string;
    original_title: string;
    description: string;
    director: string;
    producer: string;
    release_date: string;
    running_time: string;
    rt_score: string;
}

export class FilmService {
    private films: Film[] = [];

    async loadInitialData() {
        const url = 'https://ghibliapi.vercel.app/films';
        const response = await axios.get<StudioGhibliFilm[]>(url);
        const data = response.data;

        this.films = data.map((item) => {
            const now = new Date();
            return {
                id: uuid(),
                title: item.title,
                director: item.director,
                producer: item.producer,
                releaseDate: yearToFullDate(item.release_date),
                runningTime: Number(item.running_time),
                rtScore: Number(item.rt_score),
                genre: this.deriveGenre(item),
                boxOffice: this.mockBoxOffice(),
                createdAt: now,
                updatedAt: now,
            } as Film;
        });

        console.log(`Loaded ${this.films.length} films from Studio Ghibli API`);
    }

    private deriveGenre(film: StudioGhibliFilm): string {
        const desc = film.description.toLowerCase();
        if (desc.includes('spirit') || desc.includes('magic')) return 'fantasy';
        if (desc.includes('war')) return 'war';
        if (desc.includes('adventure') || desc.includes('journey')) return 'adventure';
        return 'animation';
    }

    private mockBoxOffice(): number {
        const value = 1 + Math.random() * 9;
        return Math.round(value * 10) / 10;
    }

    create(dto: CreateFilmDto): Film {
        if (!isValidPastOrToday(dto.releaseDate)) {
            const error: any = new Error('releaseDate must be a valid date in the past or today');
            error.status = 400;
            throw error;
        }

        const exists = this.films.some(
            (f) =>
                f.title.toLowerCase() === dto.title.toLowerCase() &&
                f.director.toLowerCase() === dto.director.toLowerCase(),
        );

        if (exists) {
            const error: any = new Error('Film with same title and director already exists');
            error.status = 409;
            throw error;
        }

        const now = new Date();

        const film: Film = {
            id: uuid(),
            title: dto.title,
            director: dto.director,
            producer: dto.producer,
            releaseDate: dto.releaseDate,
            runningTime: dto.runningTime,
            rtScore: dto.rtScore,
            genre: dto.genre,
            boxOffice: dto.boxOffice,
            createdAt: now,
            updatedAt: now,
        };

        this.films.push(film);
        return film;
    }

    findAll(query: QueryFilmDto) {
        const {
            page = 1,
            limit = 10,
            sortBy,
            sortOrder = 'asc',
            director,
            genre,
            minScore,
            minRuntime,
            maxRuntime,
        } = query;

        // 1. Filter
        let filtered = [...this.films];

        if (director) {
            const d = director.toLowerCase();
            filtered = filtered.filter((f) => f.director.toLowerCase() === d);
        }

        if (genre) {
            const g = genre.toLowerCase();
            filtered = filtered.filter((f) => f.genre?.toLowerCase() === g);
        }

        if (minScore !== undefined) {
            filtered = filtered.filter((f) => f.rtScore >= minScore);
        }

        if (minRuntime !== undefined) {
            filtered = filtered.filter((f) => f.runningTime >= minRuntime);
        }

        if (maxRuntime !== undefined) {
            filtered = filtered.filter((f) => f.runningTime <= maxRuntime);
        }

        // 2. Sort
        if (sortBy) {
            const factor = sortOrder === 'asc' ? 1 : -1;
            filtered.sort((a, b) => {
                let valA: any = (a as any)[sortBy];
                let valB: any = (b as any)[sortBy];

                if (sortBy === 'title') {
                    valA = valA.toLowerCase();
                    valB = valB.toLowerCase();
                } else if (sortBy === 'releaseDate') {
                    valA = new Date(valA).getTime();
                    valB = new Date(valB).getTime();
                }

                if (valA < valB) return -1 * factor;
                if (valA > valB) return 1 * factor;
                return 0;
            });
        }

        // 3. Statistics
        const statistics = this.calculateStatistics(filtered);

        // 4. Pagination
        const totalFilms = filtered.length;
        const totalPages = Math.max(1, Math.ceil(totalFilms / limit));
        const currentPage = Math.min(page, totalPages);
        const start = (currentPage - 1) * limit;
        const end = start + limit;

        const filmsPage = filtered.slice(start, end);

        return {
            films: filmsPage,
            pagination: {
                currentPage,
                totalPages,
                totalFilms,
                hasNext: currentPage < totalPages,
                hasPrev: currentPage > 1,
            },
            statistics,
        };
    }

    private calculateStatistics(films: Film[]) {
        if (!films.length) {
            return {
                highestRatedFilm: null,
                lowestRatedFilm: null,
                averageRatedFilm: null,
                totalBoxOffice: 0,
            };
        }

        let highest = films[0];
        let lowest = films[0];
        let sumScore = 0;
        let sumBox = 0;

        for (const film of films) {
            sumScore += film.rtScore;
            sumBox += film.boxOffice;
            if (film.rtScore > highest.rtScore) highest = film;
            if (film.rtScore < lowest.rtScore) lowest = film;
        }

        const avgScore = sumScore / films.length;
        let avgFilm = films[0];
        let minDiff = Math.abs(films[0].rtScore - avgScore);

        for (const film of films) {
            const diff = Math.abs(film.rtScore - avgScore);
            if (diff < minDiff) {
                minDiff = diff;
                avgFilm = film;
            }
        }

        return {
            highestRatedFilm: highest,
            lowestRatedFilm: lowest,
            averageRatedFilm: avgFilm,
            totalBoxOffice: Math.round(sumBox * 10) / 10,
        };
    }
}
