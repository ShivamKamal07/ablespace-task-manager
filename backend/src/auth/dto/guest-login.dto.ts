import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class GuestLoginDto {
  // Optional display name for the guest session; falls back to "Guest" if omitted.
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(80)
  fullName?: string;
}
