import { Injectable } from '@nestjs/common';
import { CreateLeadDto } from './dto/create-lead.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Lead } from './entities/lead.entity';
import { Repository } from 'typeorm';
import { classifyLead } from './classifiers';
import { LeadStatus } from './enums/lead.enums';

@Injectable()
export class LeadsService {
  constructor(
    @InjectRepository(Lead)
    private readonly leadRepository: Repository<Lead>,
  ) {}

  async create(createLeadDto: CreateLeadDto) {
    const status = classifyLead(createLeadDto);

    const lead = this.leadRepository.create({
      ...createLeadDto,
      status,
    });

    return this.leadRepository.save(lead);
  }

  findAll(status?: LeadStatus) {
    if (status) {
      return this.leadRepository.find({ where: { status } });
    }
    return this.leadRepository.find();
  }
}

