import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsBoolean,
  IsInt,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @Type(() => Number)
  @IsInt()
  teamId: number;

  @Type(() => Number)
  @IsInt()
  roleId: number;

  @IsBoolean()
  access: boolean;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}
