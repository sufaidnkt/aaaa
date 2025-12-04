import {
    IsString,
    IsNotEmpty,
    Length,
    IsDateString,
    IsInt,
    Min,
    Max,
    IsNumber,
} from 'class-validator';

export class CreateFilmDto {
    @IsString()
    @Length(3, 200)
    title!: string;

    @IsString()
    @IsNotEmpty()
    director!: string;

    @IsString()
    @IsNotEmpty()
    producer!: string;

    @IsDateString()
    releaseDate!: string;

    @IsInt()
    @Min(1)
    @Max(300)
    runningTime!: number;

    @IsInt()
    @Min(0)
    @Max(100)
    rtScore!: number;

    @IsString()
    @IsNotEmpty()
    genre!: string;

    @IsNumber()
    @Min(0)
    boxOffice!: number;
}
