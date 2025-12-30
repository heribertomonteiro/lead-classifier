import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

interface LoginPayload {
  username: string;
}

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async validateUser(username: string, password: string): Promise<LoginPayload> {

    const validUser = 'admin';
    const validPassword = 'admin123';

    if (username === validUser && password === validPassword) {
      return { username };
    }

    throw new UnauthorizedException('Credenciais inválidas');
  }

  async login(payload: LoginPayload) {
    const tokenPayload = { username: payload.username, sub: 1 };

    return {
      access_token: await this.jwtService.signAsync(tokenPayload),
    };
  }
}
