import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Customer } from './customer.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToMany(() => Customer, (customer) => customer.wishlist)
  customers: Customer[];
}