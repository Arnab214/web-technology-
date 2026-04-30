import {Entity, PrimaryGeneratedColumn, Column,OneToOne, OneToMany, ManyToMany, JoinColumn, JoinTable} from 'typeorm';
import { Profile } from './profile.entity';
import { Order } from './order.entity';
import { Product } from './product.entity';

@Entity()
export class Customer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @OneToOne(() => Profile, (profile) => profile.customer, { cascade: true })
  @JoinColumn()
  profile: Profile;

  @OneToMany(() => Order, (order) => order.customer)
  orders: Order[];

  @ManyToMany(() => Product, (product) => product.customers)
  @JoinTable()
  wishlist: Product[];
}