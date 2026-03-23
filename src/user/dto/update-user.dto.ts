import {
  IsEmail,
  IsOptional,
  IsString,
  IsBoolean,
  IsInt,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  name?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  teamId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  roleId?: number;

  @IsOptional()
  @IsBoolean()
  access?: boolean;

  @IsOptional()
  @IsEmail()
  email?: string;
}
