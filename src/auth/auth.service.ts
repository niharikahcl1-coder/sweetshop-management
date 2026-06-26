import { JwtService } from '@nestjs/jwt';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
constructor(
  private usersService: UsersService,
  private jwtService: JwtService,
) {}

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    if (user.password !== password) {
      throw new UnauthorizedException('Invalid password');
    }

 const payload = {
  sub: user.id,
  email: user.email,
  role: user.role,
};

return {
  access_token: await this.jwtService.signAsync(payload),
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
};
  }
}