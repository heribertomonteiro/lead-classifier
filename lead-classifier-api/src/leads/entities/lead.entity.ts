import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { LeadSource, LeadStatus, LeadBudget, LeadUrgency } from '../enums/lead.enums';

@Entity('leads')
export class Lead {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column({type: 'enum', enum: LeadSource})
  source: LeadSource;

  @Column()
  interest: string;

  @Column({type: 'enum', enum: LeadBudget})
  budget: LeadBudget;

  @Column({type: 'enum', enum: LeadUrgency})
  urgency: LeadUrgency;

  @Column({type: 'enum', enum: LeadStatus})
  status: LeadStatus;
}
