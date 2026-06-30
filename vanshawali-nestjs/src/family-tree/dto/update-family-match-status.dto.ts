import { IsIn } from 'class-validator';

export class UpdateFamilyMatchStatusDto {
  @IsIn(['PENDING', 'ACCEPTED', 'DECLINED', 'FLAGGED'])
  match_status: string;
}
