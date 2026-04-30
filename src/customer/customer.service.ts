import { Injectable, HttpException,HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Customer } from './entities/customer.entity';
import { Order } from './entities/order.entity';
import { Wishlist } from './entities/wishlist.entity'; 
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { CreateOrderDto } from './dto/createOrder.dto';
import { CartDto } from './dto/cart.dto';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class CustomerService {
  constructor(
    @InjectRepository(Customer) private customerRepo: Repository<Customer>,
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(Wishlist) private wishlistRepo: Repository<Wishlist>, 
    private mailService: MailerService,
  ) {}

  async updatePassword(id: number, password: string) {
    const user = await this.customerRepo.findOneBy({ id });
    if (!user) throw new HttpException('User not found', 404);

    user.password = await bcrypt.hash(password, 10);
    await this.customerRepo.save(user);
    return{
      message: 'password update successfully',
      id: user.id,
      Name: user.name,
    }
  }

  async getProfile(id: number) {
    return this.customerRepo.findOne({
      where: { id },
      relations: ['profile'],
    });
  }

  async getOneCustomer(id: number) {
    return this.customerRepo.findOneBy({ id }); 
  }

  async updateCustomer(id: number, dto: UpdateCustomerDto) {
    const user = await this.customerRepo.findOneBy({ id });
    if (!user) throw new HttpException('User not found', 404);

    Object.assign(user, dto);
    return this.customerRepo.save(user);
  }

  async getOrders(id: number) {
    return this.orderRepo.find({
      where: { customer: { id } },
    });
  }
  async getOrderDetail(orderId: number) {
  const order = await this.orderRepo.findOne({ 
    where: { id: orderId },
    relations: ['customer'] 
  });
  if (!order) {
    throw new HttpException('Order not found', 404);
  }
  return order;
  }

  // async createOrder(customerId: number, dto: CreateOrderDto) {
  // const order = await this.orderRepo.save({
  //   ...dto,
  //   customer: { id: customerId }
  // });
  // const orderDetails = await this.orderRepo.findOne({
  //   where: { id: order.id },
  //   // relations: ['customer']
  // }); 

  // return {
  //  // message: 'Order created successfully!',
  //   ...orderDetails
  // };
  // }
  async createOrder(customerId: number, dto: CreateOrderDto) {

  const order = await this.orderRepo.save({
    ...dto,
    customer: { id: customerId }
  });

  const orderDetails = await this.orderRepo.findOne({
    where: { id: order.id },
    select: ['id', 'productName'] 
  });

  return orderDetails;
}

  async deleteOrder(orderId: number) {
    return this.orderRepo.delete(orderId);
  }

  async addToCart(customerId: number, dto: CartDto) {
  const customer = await this.customerRepo.findOneBy({ id: customerId });
  if (!customer) {
    throw new HttpException('Customer not found', 404);
  }
  return { 
    message: `Product added to cart for ${customer.name}`, 
    data: {productId: dto.productId,
      // customerId: customerId,
      // name: customer.name,   
      // email: customer.email, 
    }
  };
  }

  async getWishlist(id: number) {
    return this.customerRepo.findOne({
      where: { id },
      relations: ['wishlist'],
    });
  }
  async addToWishlist(userId: number, productId: number) {
    const item = this.wishlistRepo.create({ userId, productId });
    return this.wishlistRepo.save(item);
  }

  async removeFromWishlist(id: number) {
    return this.wishlistRepo.delete(id);
  }

  async sendSupportMail(email: string) {
    await this.mailService.sendMail({
      to: email,
      subject: 'Support',
      text: 'welcome',
    });
    return { message: 'Mail sent' };
  }

  async hashPassword(password: string) {
    return bcrypt.hash(password, 10);
  }

  async removeCustomer(id: number) {
  const customer = await this.customerRepo.findOneBy({ id });
  
  if (!customer) {
    throw new HttpException('customer not avail able', HttpStatus.NOT_FOUND);
  }
  return {
    message: `Customer ID ${id} deleted `
  };
}
}