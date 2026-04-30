import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Customer } from './customer.entity';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  productName: string;

  @Column('float')
  price: number;

  @ManyToOne(() => Customer, (customer) => customer.orders)
  customer: Customer;
}