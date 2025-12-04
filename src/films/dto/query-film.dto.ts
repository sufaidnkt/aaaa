import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class QueryFilmDto {
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    limit: number = 10;

    @IsOptional()
    @IsString()
    @IsIn(['title', 'releaseDate', 'rtScore'])
    sortBy?: 'title' | 'releaseDate' | 'rtScore';

    @IsOptional()
    @IsString()
    @IsIn(['asc', 'desc'])
    sortOrder: 'asc' | 'desc' = 'asc';

    @IsOptional()
    @IsString()
    director?: string;

    @IsOptional()
    @IsString()
    genre?: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(0)
    minScore?: number;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    minRuntime?: number;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    maxRuntime?: number;
}
