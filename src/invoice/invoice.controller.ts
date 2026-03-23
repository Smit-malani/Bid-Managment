// invoice.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Req,
  Delete,
  Request,
  UseGuards,
  Res,
  NotFoundException,
} from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('invoices')
export class InvoiceController {
  constructor(private readonly invoiceService: InvoiceService) {}

  @Post()
  @Permissions('CREATE_INVOICE')
  create(@Body() createInvoiceDto: CreateInvoiceDto, @Request() req) {
    console.log(req.user);
    const userId = req.user.userId;
    return this.invoiceService.create(createInvoiceDto, userId);
  }

  @Get()
  findAll(@Req() req: any) {
    const userId = req.user.userId;
    return this.invoiceService.findAll(userId);
  }

  @Patch(':id')
  @Permissions('UPDATE_INVOICE')
  update(@Param('id') id: string, @Body() updateInvoiceDto: UpdateInvoiceDto) {
    return this.invoiceService.update(+id, updateInvoiceDto);
  }

  @Delete(':id')
  @Permissions('DELETE_INVOICE')
  remove(@Param('id') id: string, @Req() req: any) {
    const userId = req.user.userId;
    return this.invoiceService.softDelete(+id, userId);
  }

  @Get(':id/download')
   @Public()
  async downloadInvoice(@Param('id') id: number, @Res() res: any) {
    const invoice = await this.invoiceService.findOneWithDetails(id);

    if (!invoice) throw new NotFoundException('Invoice not found');

    const PDFDocument = require('pdfkit');
    const doc = new PDFDocument({ margin: 50, size: 'A4' });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=invoice-${invoice.invoiceNo}.pdf`,
    );
    doc.pipe(res);

    // 🎨 COLORS & BRANDING
    const BRAND_BLUE = '#2563EB'; // Professional Blue for MAVRIX
    const TEXT_DARK = '#111827';
    const ACCENT_BG = '#12234F';
    const TEXT_GRAY = '#6B7280';
    const BORDER_COLOR = '#E5E7EB';

    const bid = invoice.bids?.[0] || {};
    const client = bid.client || {};

    // 1. HEADER - MAVRIX in Blue
    doc
      .fillColor(BRAND_BLUE)
      .fontSize(26)
      .text('MAVRIX', 50, 50, { characterSpacing: 1 }); // Brand update
    doc
      .fillColor(TEXT_DARK)
      .fontSize(30)
      .text('INVOICE', 350, 45, { align: 'right' });
    doc
      .fontSize(10)
      .fillColor(TEXT_GRAY)
      .text(`REF: #INV-${invoice.invoiceNo}`, 350, 80, { align: 'right' });

    doc.moveTo(50, 120).lineTo(550, 120).strokeColor(BORDER_COLOR).stroke();

    // 2. CLIENT DETAILS (Name, Company, Email)
    doc.fillColor(TEXT_GRAY).fontSize(10).text('CLIENT DETAILS', 50, 140);
    doc
      .fillColor(TEXT_DARK)
      .fontSize(12)
      .text(client.clientName || 'N/A', 50, 160);
    doc
      .fontSize(10)
      .text(bid.company?.companyName || 'Private Company', 50, 175);
    doc.fillColor(BRAND_BLUE).text(client.clientEmail || '', 50, 190); // Displaying specific fields

    // BILLING SUMMARY (Right side)
    doc.fillColor(TEXT_GRAY).text('BILLING SUMMARY', 350, 140);
    doc
      .fillColor(TEXT_DARK)
      .text(
        `Issue Date: ${new Date(invoice.invoiceDate).toLocaleDateString('en-GB')}`,
        350,
        160,
      );
    doc.text(`Project Code: ${bid.projectCode || 'N/A'}`, 350, 175); // Added Project Code

    doc.moveDown(5);

    // 3. SERVICE DESCRIPTION TABLE
    const tableTop = 260;
    doc.rect(50, tableTop, 500, 25).fill(ACCENT_BG);
    doc
      .font('Helvetica-Bold') // Set to Bold
      .fillColor('white')     // Set to White (Crucial!)
      .fontSize(10)
      .text('SERVICE DESCRIPTION', 60, tableTop + 8);

    doc.text('LINE TOTAL', 450, tableTop + 8, { align: 'right', width: 90 });
    doc.font('Helvetica').fillColor('#111827');

    const itemY = tableTop + 40;
    doc.fontSize(11).text(bid.bidName || 'Project Services', 60, itemY);

    // Custom Description line with Project Code and Country (CO)
    const descriptionText = `Project Code: ${bid.projectCode || 'N/A'} | Country: ${bid.CO || 'N/A'}`;
    doc
      .fontSize(9)
      .fillColor(TEXT_GRAY)
      .text(descriptionText, 60, itemY + 15); // Added Country & Code

    doc
      .fillColor(TEXT_DARK)
      .text(`$${Number(bid.bidValue || 0).toLocaleString()}`, 450, itemY, {
        align: 'right',
        width: 90,
      });
    doc
      .moveTo(50, itemY + 40)
      .lineTo(550, itemY + 40)
      .strokeColor(BORDER_COLOR)
      .stroke();

    // 4. CALCULATION LOGIC
    // Logic: bid value + (bid value - closed value) = final amount
  const bidVal = Number(bid.bidValue || 0);
const closedVal = Number(bid.closedTotal || 0);

// Use closedTotal if exists, else bidValue
const finalAmount = closedVal > 0 ? closedVal : bidVal;

// Difference (optional display)
const adjustment = finalAmount - bidVal;

    const totalsY = itemY + 60;
    doc
      .fontSize(10)
      .fillColor(TEXT_GRAY)
      .text('Standard Bid Value', 350, totalsY);
    doc.fillColor(TEXT_DARK).text(`$${bidVal.toLocaleString()}`, 450, totalsY, {
      align: 'right',
      width: 90,
    });

    doc.fillColor(TEXT_GRAY).text('Adjustment (Diff)', 350, totalsY + 20);
    doc
      .fillColor(TEXT_DARK)
      .text(`$${adjustment.toLocaleString()}`, 450, totalsY + 20, {
        align: 'right',
        width: 90,
      });

    // Final Total Box
    doc.rect(340, totalsY + 40, 210, 30).fill(ACCENT_BG);
    doc
      .font('Helvetica-Bold') // This makes the text BOLD
      .fillColor('white')
      .fontSize(12)
      .text('TOTAL DUE', 350, totalsY + 50);
   doc.text(`$${finalAmount.toLocaleString()}`, 450, totalsY + 50, {
      align: 'right',
      width: 90,
    });
    doc.font('Helvetica').fontSize(8);

    // 5. FOOTER
    doc
      .fillColor(TEXT_GRAY)
      .fontSize(8)
      .text('Verified Invoice by MAVRIX Systems', 50, 750);
    doc.text('Page 1/1', 500, 750, { align: 'right' });

    doc.end();
  }
}
