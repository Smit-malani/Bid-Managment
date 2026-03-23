import { IsString, IsInt, IsOptional, IsDateString, IsNotEmpty } from 'class-validator';

export class CreateBidDto {
  @IsString()
  @IsNotEmpty()
  bidName: string;

  @IsString()
  @IsNotEmpty()
  bidValue: string;

  @IsInt()
  @IsNotEmpty()
  teamId: number;

  @IsInt()
  @IsNotEmpty()
  companyId: number;

  @IsInt()
  @IsNotEmpty()
  clientId: number;

  @IsInt()
  @IsNotEmpty()
  marketId: number;

  @IsNotEmpty()
  @IsString()
  CO: string

  @IsInt()
  @IsNotEmpty()
  bidTypeId: number;

  @IsString()
  @IsOptional()
  projectNote?: string;

  @IsInt()
  @IsOptional()
  bidStatusId?: number;

}
