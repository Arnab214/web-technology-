import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerService } from './customer.service';
import { CustomerController } from './customer.controller';
import { Customer } from './entities/customer.entity';
import { Order } from './entities/order.entity';
import { Profile } from './entities/profile.entity'; 
import { Product } from './entities/product.entity'; 
import { MailerModule } from '@nestjs-modules/mailer';
import { Wishlist } from './entities/wishlist.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Customer, Order, Profile, Product,Wishlist]), 
    MailerModule, 
  ],
  controllers: [CustomerController],
  providers: [CustomerService],
  exports: [MailerModule],
})
export class CustomerModule {}