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
import type { Campaign } from '@/lib/types';


const formatDate = (dateString: string) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

export default function CampanhasPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isWizardOpen, setWizardOpen] = useState(false);

  const handleAddCampaign = (newCampaignData: Omit<Campaign, 'id' | 'createdAt' | 'stats' | 'status'>) => {
    
    // Simulate backend processing
    const campaignToAdd: Campaign = {
      ...newCampaignData,
      id: `CAMP-${String(campaigns.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      status: newCampaignData.scheduledAt ? 'Agendada' : 'Processando',
      stats: {
        total: newCampaignData.audience.length,
        sent: 0,
        read: 0,
      }
    };

    setCampaigns((prev) => [campaignToAdd, ...prev]);

    // Simulate n8n processing queue for non-scheduled campaigns
    if (!campaignToAdd.scheduledAt) {
      const interval = setInterval(() => {
        setCampaigns(prev => prev.map(c => {
          if (c.id === campaignToAdd.id && c.stats.sent < c.stats.total) {
            const newSent = c.stats.sent + Math.floor(Math.random() * (c.stats.total / 10)) + 1;
            const sent = Math.min(newSent, c.stats.total);
            const read = Math.floor(sent * (Math.random() * (0.8 - 0.3) + 0.3)); // Simulate 30-80% read rate

            return {
              ...c,
              stats: { ...c.stats, sent, read },
              status: sent === c.stats.total ? 'Concluída' : 'Processando',
            };
          }
          return c;
        }));
      }, 2000);

      setTimeout(() => clearInterval(interval), 2000 * 15);
    }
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
                {campaigns.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      Nenhuma campanha criada ainda.
                    </TableCell>
                  </TableRow>
                ) : (
                  campaigns.map((campaign) => {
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
                                {campaign.status === 'Agendada' ? `${campaign.stats.total} contatos` : `${campaign.stats.sent} Enviados | ${campaign.stats.read} Lidos`}
                               </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          {formatDate(campaign.createdAt)}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
