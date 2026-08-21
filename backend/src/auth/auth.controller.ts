import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { GuestLoginDto } from './dto/guest-login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Google OAuth is shown in the UI per the design but is not wired up here —
  // see the README for why, and how to add it.
  @Post('guest')
  async guestLogin(@Body() dto: GuestLoginDto) {
    return this.authService.continueAsGuest(dto.fullName);
  }
}
