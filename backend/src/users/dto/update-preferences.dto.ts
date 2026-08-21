import { IsIn, IsOptional } from 'class-validator';

export class UpdatePreferencesDto {
  @IsOptional()
  @IsIn(['light', 'dark'])
  theme?: 'light' | 'dark';

  @IsOptional()
  @IsIn(['amber', 'blue', 'pink', 'rose', 'emerald', 'black'])
  colorMode?: 'amber' | 'blue' | 'pink' | 'rose' | 'emerald' | 'black';
}
