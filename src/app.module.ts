import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TeamModule } from './team/team.module';
import { RoleModule } from './role/role.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { PermissionModule } from './permission/permission.module';
import { CompanyModule } from './company/company.module';
import { ClientModule } from './client/client.module';
import { BidTypeModule } from './bid-type/bid-type.module';
import { MarketModule } from './market/market.module';
import { BidStatusModule } from './bid-status/bid-status.module';
import { BidModule } from './bid/bid.module';
import { InvoiceModule } from './invoice/invoice.module';
import { InvoiceStatusModule } from './invoice-status/invoice-staus.module';

@Module({
  imports: [
    TeamModule,
    RoleModule,
    UserModule,
    AuthModule,
    PermissionModule,
    CompanyModule,
    ClientModule,
    BidTypeModule,
    MarketModule,
    BidStatusModule,
    BidModule,
    InvoiceModule,
    InvoiceStatusModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
