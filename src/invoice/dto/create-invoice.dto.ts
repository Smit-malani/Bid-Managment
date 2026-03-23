import { IsBoolean, IsDateString, IsInt, IsNumber, IsString } from "class-validator";


export class CreateInvoiceDto {
  @IsNumber()
  invoiceNo: number;

  @IsString()
  invoiceAmount: string;

  @IsInt()
  invoiceStatusId: number;

  @IsDateString()
  invoiceDate: string;

  @IsInt()
  bidId: number;

  @IsBoolean()
  isdeleted: boolean; // Add this field
}

