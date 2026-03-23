import { IsString, IsOptional, IsDateString, IsInt } from 'class-validator';

export class UpdateBidDto {
  @IsString()
  @IsOptional()
  bidName?: string;

  @IsString()
  @IsOptional()
  bidValue?: string;

  @IsInt()
  @IsOptional()
  teamId?: number;

  @IsInt()
  @IsOptional()
  companyId?: number;

  @IsInt()
  @IsOptional()
  clientId?: number;

  @IsInt()
  @IsOptional()
  marketId?: number;


    @IsString()
    @IsOptional()
    CO: string

  @IsInt()
  @IsOptional()
  bidTypeId?: number;

  @IsString()
  @IsOptional()
  projectNote?: string;

  @IsDateString()
  @IsOptional()
  receivedDate?: string;

  @IsDateString()
  @IsOptional()
  repliedDate?: string;

  @IsInt()
  @IsOptional()
  bidStatusId?: number;

  @IsDateString()
  @IsOptional()
  dateOfWon?: string;

  @IsString()
  @IsOptional()
  projectCode?: string;

  @IsString()
  @IsOptional()
  closedTotal?: string;

  @IsInt()
  @IsOptional()
  invoiceId?: number;
}
