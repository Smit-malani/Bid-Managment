import { IsString, IsEmail, IsInt, IsBoolean, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateClientDto {
  @IsString()
  @IsNotEmpty()
  clientName: string;

  @IsEmail()
  @IsNotEmpty()
  clientEmail: string;

  @IsInt()
  @IsNotEmpty()
  companyId: number;

  @IsBoolean()
  @IsOptional()
  isActive: boolean;
}