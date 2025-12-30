import { CreateLeadDto } from './dto/create-lead.dto';
import { LeadBudget, LeadUrgency, LeadSource, LeadStatus } from './enums/lead.enums';

export function classifyLead(lead: CreateLeadDto): LeadStatus {
  let score = 0;

  if (lead.source === LeadSource.INDICACAO) score += 3;
  if (lead.source === LeadSource.GOOGLE_ADS) score += 2;

  if (lead.budget === LeadBudget.ALTO) score += 3;
  if (lead.budget === LeadBudget.MEDIO) score += 2;

  if (lead.urgency === LeadUrgency.IMEDIATO) score += 3;
  if (lead.urgency === LeadUrgency.CURTO) score += 2;

  if (score >= 8) return LeadStatus.QUENTE;
  if (score >= 4) return LeadStatus.MORNO;
  return LeadStatus.FRIO;
}
