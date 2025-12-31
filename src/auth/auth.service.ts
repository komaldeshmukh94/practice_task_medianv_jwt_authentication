import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

// Define User type
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class AuthService {
  private users: User[] = []; // In-memory storage

  constructor(private readonly jwtService: JwtService) {}

  // Register user
  async register(registerDto: RegisterDto) {
    // Check if user already exists
    const userExist = this.users.find(u => u.email === registerDto.email);
    if (userExist) {
      return { message: 'User already exists' };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    // Create user
    const user: User = {
      id: Date.now(), // simple unique id
      ...registerDto,
      password: hashedPassword,
    };

    this.users.push(user);

    return { id: user.id, email: user.email };
  }

  // Login user
  async login(email: string, password: string) {
    const user = this.users.find(u => u.email === email);
    if (!user) return { message: 'Invalid credentials' };

    const match = await bcrypt.compare(password, user.password);
    if (!match) return { message: 'Invalid credentials' };

    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  // Optional: get all users (for testing)
  getAllUsers() {
    return this.users.map(u => ({ id: u.id, name: u.name, email: u.email }));
  }
}


