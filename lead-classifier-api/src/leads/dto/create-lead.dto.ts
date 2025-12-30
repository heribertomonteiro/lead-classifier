import { LeadSource, LeadBudget, LeadUrgency } from '../enums/lead.enums';
import { IsEmail, IsEnum, IsNotEmpty } from 'class-validator';

export class CreateLeadDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsEnum(LeadSource)
  source: LeadSource;

  @IsNotEmpty()
  interest: string;

  @IsEnum(LeadBudget)
  budget: LeadBudget;
  
  @IsEnum(LeadUrgency)
  urgency: LeadUrgency;
}
