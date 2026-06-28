import { IsDateString, IsInt, IsString, MaxLength, Min } from 'class-validator';

export class CreateEventoDto {
  @IsString()
  @MaxLength(150)
  titulo!: string;

  @IsString()
  @MaxLength(255)
  descripcion!: string;

  @IsDateString()
  fecha!: string;

  @IsString()
  @MaxLength(150)
  lugar!: string;

  @IsInt()
  @Min(1)
  capacidad!: number;

  @IsString()
  @MaxLength(50)
  estado!: string;
}
