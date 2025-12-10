'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { CampaignStatus } from '@/lib/types';

interface CampaignStatusBadgeProps {
  status: CampaignStatus;
}

export function CampaignStatusBadge({ status }: CampaignStatusBadgeProps) {
  const variants: Record<CampaignStatus, string> = {
    'Concluída': 'bg-green-100 text-green-800 border-green-200',
    'Processando': 'bg-blue-100 text-blue-800 border-blue-200',
    'Agendada': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Falha': 'bg-red-100 text-red-800 border-red-200',
    'Rascunho': 'bg-gray-100 text-gray-800 border-gray-200',
  };
  return <Badge className={cn('text-xs font-semibold', variants[status])}>{status}</Badge>;
}
