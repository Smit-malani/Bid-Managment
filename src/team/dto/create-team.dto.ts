import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateTeamDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  teamName: string;
}