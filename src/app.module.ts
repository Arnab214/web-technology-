import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MailerModule } from '@nestjs-modules/mailer';
import { CustomerModule } from './customer/customer.module';
import { AuthModule } from './customer/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'arnab', 
      database: 'E-commerce',
      autoLoadEntities: true,
      synchronize: true,
    }),


    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 465, 
        secure: true,
        auth: {
          user: 'arnabhasan910@gmail.com',
          pass: 'unrw denq sekx xtex', 
        },
      },
    }),
    CustomerModule,
    AuthModule,
  ],
})
export class AppModule {}