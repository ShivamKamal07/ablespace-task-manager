import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async continueAsGuest(fullName?: string) {
    const user = await this.usersService.createGuest(fullName?.trim() || 'Guest');

    const accessToken = this.jwtService.sign({
      sub: user._id.toString(),
      fullName: user.fullName,
    });

    return { accessToken, user };
  }
}
