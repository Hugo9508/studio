// This file can be used to store any shared types.

export type CampaignStatus = 'Rascunho' | 'Agendada' | 'Processando' | 'Concluída' | 'Falha';

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  stats: {
    total: number;
    sent: number;
    read: number;
  };
  audience: {
    phone: string;
    vars: { [key: string]: string };
  }[];
  content: {
    template: string;
    mediaUrl?: string;
  };
  scheduledAt?: string;
  createdAt: string;
}
