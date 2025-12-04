export interface Film {
    id: string;
    title: string;
    director: string;
    producer: string;
    releaseDate: string;   // YYYY-MM-DD
    runningTime: number;
    rtScore: number;
    genre?: string;
    boxOffice: number;     // in millions
    createdAt: Date;
    updatedAt: Date;
}
