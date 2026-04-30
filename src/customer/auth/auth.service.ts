import { Injectable, HttpException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';
import { Customer } from '../entities/customer.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Customer) private repo: Repository<Customer>,
    private jwtService: JwtService,
  ) {}

  async register(data: RegisterDto) {
    const hashed = await bcrypt.hash(data.password, 10);

    const user = this.repo.create({
      ...data,
      password: hashed,
    });

    return this.repo.save(user);
  }

  async login(data: LoginDto) { 
    const user = await this.repo.findOneBy({ email: data.email });

    if (!user) throw new HttpException('User not found', 404);

    const match = await bcrypt.compare(data.password, user.password);
    if (!match) throw new HttpException('Invalid password', 401);

    const payload = { id: user.id, email: user.email };

    return {
      access_token: this.jwtService.sign(payload),
      //name: user.name
    };
  }
}



























      // id: user.id,
      // name: user.name, 
      // email: user.email