'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlusCircle } from 'lucide-react';
import { CampaignWizard } from '@/components/dashboard/campanhas/campaign-wizard';
import { CampaignStatusBadge } from '@/components/dashboard/campanhas/campaign-status-badge';
import { Progress } from '@/components/ui/progress';

export type CampaignStatus = 'Concluída' | 'Processando' | 'Agendada' | 'Falha';

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  stats: {
    total: number;
    sent: number;
    read: number;
  };
  createdAt: string;
}

const initialCampaigns: Campaign[] = [
  {
    id: 'CAMP-001',
    name: 'Promoção Dia dos Pais',
    status: 'Concluída',
    stats: { total: 150, sent: 150, read: 85 },
    createdAt: '2024-07-20T10:00:00Z',
  },
  {
    id: 'CAMP-002',
    name: 'Lançamento Coleção Verão',
    status: 'Processando',
    stats: { total: 342, sent: 120, read: 40 },
    createdAt: '2024-07-28T14:00:00Z',
  },
  {
    id: 'CAMP-003',
    name: 'Lembrete de Vencimentos',
    status: 'Agendada',
    stats: { total: 58, sent: 0, read: 0 },
    createdAt: '2024-07-29T09:00:00Z',
  },
];

const formatDate = (dateString: string) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

export default function CampanhasPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [isWizardOpen, setWizardOpen] = useState(false);

  const handleAddCampaign = (newCampaign: Omit<Campaign, 'id' | 'createdAt'>) => {
    const campaignToAdd: Campaign = {
      ...newCampaign,
      id: `CAMP-${String(campaigns.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
    };
    setCampaigns((prev) => [campaignToAdd, ...prev]);
  };

  return (
    <>
      <CampaignWizard
        isOpen={isWizardOpen}
        onOpenChange={setWizardOpen}
        onSave={handleAddCampaign}
      />
      <div className="flex flex-col gap-8">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Campanhas de Marketing
          </h1>
          <div className="flex items-center gap-2">
            <Button onClick={() => setWizardOpen(true)}>
              <PlusCircle className="mr-2" />
              Nova Campanha
            </Button>
          </div>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Histórico de Campanhas</CardTitle>
            <CardDescription>
              Acompanhe o status e as estatísticas de suas campanhas de
              WhatsApp.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome da Campanha</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Progresso</TableHead>
                  <TableHead className="text-right">Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns.map((campaign) => {
                  const progress =
                    campaign.stats.total > 0
                      ? (campaign.stats.sent / campaign.stats.total) * 100
                      : 0;
                  return (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell>
                        <CampaignStatusBadge status={campaign.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {campaign.status === 'Processando' ? (
                            <>
                              <Progress value={progress} className="w-40" />
                              <span className="text-xs text-muted-foreground">
                                {campaign.stats.sent}/{campaign.stats.total}
                              </span>
                            </>
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              {campaign.stats.sent} Enviados | {campaign.stats.read} Lidos
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        {formatDate(campaign.createdAt)}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
