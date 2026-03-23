import { IsDateString, IsInt, IsOptional, IsString } from "class-validator";

export class UpdateInvoiceDto {
  @IsOptional()
  @IsString()
  invoiceAmount?: string;

  @IsOptional()
  @IsInt()
  invoiceStatusId?: number;

  @IsOptional()
  @IsDateString()
  invoiceDate?: string;
}