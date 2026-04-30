import {Controller, Get, Put, Post, Delete, Patch,Body, Req, Param, UseGuards, ValidationPipe} from '@nestjs/common';
import { ParseIntPipe } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { CartDto } from './dto/cart.dto';
import { UpdatePasswordDto } from './dto/updatePassword.dto';
import { CreateOrderDto } from './dto/createOrder.dto';

@UseGuards(JwtAuthGuard)
@Controller('customer')
export class CustomerController {
  constructor(private service: CustomerService) {}

  @Get('support')
  support(@Req() req) {
    return this.service.sendSupportMail(req.user.email);
  }

  @Get('profile')
  getProfile(@Req() req) {
    return this.service.getProfile(req.user.id);
  }

  @Get(':id') 
  findOne(@Param('id') id: string) {
    return this.service.getOneCustomer(+id); 
  }

  @Put('update/:id') 
  updateSpecificUser(@Param('id') id: number, @Body() dto: UpdateCustomerDto) {
    return this.service.updateCustomer(id, dto); 
  }

  @Patch('update-password')
  updatePassword(@Req() req, @Body() dto: UpdatePasswordDto) {
    return this.service.updatePassword(req.user.id, dto.password);
  }

  @Patch('update-password/:id') 
  updateSpecificPassword(
    @Param('id') id: number, 
    @Body() dto: UpdatePasswordDto 
  ) {
    return this.service.updatePassword(id, dto.password);
  }

  @Get('order/:customerId')
  getSpecificUserOrders(@Param('customerId') customerId: number) {
  return this.service.getOrders(customerId);
  }

  @Post('order/create/:customerId')
  createOrderForSpecificUser(
    @Param('customerId') customerId: number,
    @Body() orderDto: CreateOrderDto 
  ) {
    return this.service.createOrder(customerId, orderDto);
  }
  @Get('order-details/:id')
  getOrderDetails(@Param('id') id: number) {
  return this.service.getOrderDetail(id);
  }

  @Delete('order/:id')
  deleteOrder(@Param('id') id: number) {
    return this.service.deleteOrder(id);
  }

  @Post('cart/:customerId')
  addCart(
  @Param('customerId') customerId: number,
  @Body(new ValidationPipe()) dto: CartDto
  ) {
  return this.service.addToCart(customerId,dto);
  }
    
  @Get('wishlist')
  getWishlist(@Req() req) {
    return this.service.getWishlist(req.user.id);
  }

  @Delete('delete-profile/:id')
  @UseGuards(JwtAuthGuard)
  deleteCustomer(@Param('id') id: number) {
    return this.service.removeCustomer(id); 
  }

}
