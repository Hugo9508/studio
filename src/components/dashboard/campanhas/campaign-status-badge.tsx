'use client';

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type CampaignStatus = 'Completed' | 'Processing' | 'Scheduled' | 'Failed' | 'Draft';

interface CampaignStatusBadgeProps {
    status: CampaignStatus;
    className?: string;
}

const statusConfig: Record<CampaignStatus, { label: string, className: string }> = {
    Completed: { label: 'Concluída', className: 'bg-green-100 text-green-800 border-green-200' },
    Processing: { label: 'Processando', className: 'bg-blue-100 text-blue-800 border-blue-200' },
    Scheduled: { label: 'Agendada', className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
    Failed: { label: 'Falhou', className: 'bg-red-100 text-red-800 border-red-200' },
    Draft: { label: 'Rascunho', className: 'bg-gray-100 text-gray-800 border-gray-200' },
};


export function CampaignStatusBadge({ status, className }: CampaignStatusBadgeProps) {
    const config = statusConfig[status] || statusConfig.Draft;

    return (
        <Badge className={cn(config.className, "font-medium", className)}>{config.label}</Badge>
    );
}
