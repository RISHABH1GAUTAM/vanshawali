import { IsIn, IsNumber } from 'class-validator';

export class InviteFamilyMemberDto {
  @IsNumber()
  family_account_id: number;

  @IsNumber()
  user_id: number;

  @IsIn(['EDITOR', 'VIEWER'])
  role: string;
}
