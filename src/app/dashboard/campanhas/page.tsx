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

  // Simula o processamento assíncrono de uma campanha pelo n8n
  const simulateN8nProcessing = (campaignId: string) => {
    const processingInterval = setInterval(() => {
      setCampaigns(prev => prev.map(c => {
        // Encontra a campanha e atualiza seu progresso
        if (c.id === campaignId && c.status === 'Processando' && c.stats.sent < c.stats.total) {
          const sentInBatch = Math.floor(Math.random() * (c.stats.total / 10)) + 1;
          const newSent = c.stats.sent + sentInBatch;
          const sent = Math.min(newSent, c.stats.total);
          // Simula uma taxa de leitura entre 30% e 80%
          const read = Math.floor(sent * (Math.random() * (0.8 - 0.3) + 0.3)); 

          const isComplete = sent === c.stats.total;

          if (isComplete) {
            clearInterval(processingInterval); // Para a simulação quando concluído
          }

          return {
            ...c,
            stats: { ...c.stats, sent, read },
            status: isComplete ? 'Concluída' : 'Processando',
          };
        }
        return c;
      }));
    }, 2000); // A cada 2 segundos, simula um lote de envios
  };


  const handleAddCampaign = (newCampaignData: Omit<Campaign, 'id' | 'createdAt' | 'stats' | 'status'>) => {
    // 1. Cria o objeto da campanha com dados iniciais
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

    // 2. Adiciona a nova campanha à lista na UI
    setCampaigns((prev) => [campaignToAdd, ...prev]);

    // 3. Se a campanha não for agendada, inicia a simulação do processamento (que seria o trabalho do n8n)
    if (campaignToAdd.status === 'Processando') {
      simulateN8nProcessing(campaignToAdd.id);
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
