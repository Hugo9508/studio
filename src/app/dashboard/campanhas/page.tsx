'use client';

import { useState, useEffect } from 'react';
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
import { PlusCircle, AlertTriangle } from 'lucide-react';
import { CampaignWizard } from '@/components/dashboard/campanhas/campaign-wizard';
import { CampaignStatusBadge } from '@/components/dashboard/campanhas/campaign-status-badge';
import { Progress } from '@/components/ui/progress';
import type { Campaign } from '@/lib/types';
import { useN8n } from '@/hooks/use-n8n';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';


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
  const { campaignWebhookUrl } = useN8n();
  const { toast } = useToast();

  const handleAddCampaign = async (newCampaignData: Omit<Campaign, 'id' | 'createdAt' | 'stats' | 'status'>) => {
    if (!campaignWebhookUrl) {
      toast({
        variant: 'destructive',
        title: "URL do Webhook não configurada",
        description: "Por favor, configure a URL do webhook de campanhas na página de integrações.",
      });
      return;
    }

    const campaignToAdd: Campaign = {
      ...newCampaignData,
      id: `CAMP-${String(campaigns.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      status: 'Processando',
      stats: {
        total: newCampaignData.audience.length,
        sent: 0,
        read: 0,
        failed: 0,
      }
    };
    
    // Adiciona a campanha à UI imediatamente
    setCampaigns((prev) => [campaignToAdd, ...prev]);
    setWizardOpen(false); 

    const n8nPayload = {
        campaign_id: campaignToAdd.id,
        config: {
            instance: "SimplitERP",
            min_delay: 5,
            max_delay: 20
        },
        message: {
            text: campaignToAdd.content.template,
            media: campaignToAdd.content.mediaUrl
        },
        audience: campaignToAdd.audience
    };

    try {
        console.log('[Disparando Campanha] Enviando payload para n8n:', n8nPayload);
        const response = await fetch(campaignWebhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(n8nPayload),
        });

        if (!response.ok) {
            throw new Error(`Falha no webhook: ${response.statusText}`);
        }
        
        toast({
          title: "Campanha em processamento!",
          description: `A campanha "${campaignToAdd.name}" foi enviada para o n8n.`,
        });
        
    } catch (error: any) {
        console.error("Erro ao disparar webhook:", error);
        setCampaigns(prev => prev.map(c => 
            c.id === campaignToAdd.id ? {...c, status: 'Falha'} : c
        ));
        toast({
          variant: 'destructive',
          title: "Erro ao enviar campanha",
          description: error.message || "Não foi possível conectar ao webhook do n8n.",
        });
    }
  };

  // Efeito para receber atualizações da API de callback
  useEffect(() => {
    // Em uma aplicação real, esta lógica seria substituída por WebSockets ou Server-Sent Events
    // que seriam atualizados pelo backend quando o endpoint /api/n8n-callback é chamado.
    // Para simular a atualização, vamos monitorar mudanças no console.
    
    const originalLog = console.log;
    console.log = (...args) => {
        if (typeof args[0] === 'string' && args[0].includes('[N8N-CALLBACK]')) {
            const data = args[1];
            setCampaigns(prevCampaigns => 
                prevCampaigns.map(c => {
                    if (c.id === data.campaign_id) {
                        const newStats = { ...c.stats };
                        if(data.stats?.sent) newStats.sent += data.stats.sent;
                        if(data.stats?.read) newStats.read += data.stats.read;
                        if(data.stats?.failed) newStats.failed += data.stats.failed;

                        return {
                            ...c,
                            status: data.status || c.status,
                            stats: newStats,
                        };
                    }
                    return c;
                })
            );
        }
        originalLog.apply(console, args);
    };

    return () => {
        console.log = originalLog;
    };
  }, []);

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
            <Button onClick={() => setWizardOpen(true)} disabled={!campaignWebhookUrl}>
              <PlusCircle className="mr-2" />
              Nova Campanha
            </Button>
          </div>
        </header>

        {!campaignWebhookUrl && (
            <Card className="border-yellow-400 bg-yellow-50">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <AlertTriangle className="h-6 w-6 text-yellow-700" />
                    <div>
                        <CardTitle className="text-yellow-900">Ação Necessária</CardTitle>
                        <CardDescription className="text-yellow-800">
                            Você precisa configurar a URL do webhook de campanhas para poder criar e disparar envios.
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <Link href="/dashboard/integracoes">
                        <Button variant="outline">
                            Configurar Integração N8N
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        )}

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
                  <TableHead>Estatísticas (Lidos/Falhas)</TableHead>
                  <TableHead className="text-right">Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                      Nenhuma campanha criada ainda.
                    </TableCell>
                  </TableRow>
                ) : (
                  campaigns.map((campaign) => {
                    const progress =
                      campaign.stats.total > 0
                        ? ((campaign.stats.sent + campaign.stats.failed) / campaign.stats.total) * 100
                        : 0;
                    return (
                      <TableRow key={campaign.id}>
                        <TableCell className="font-medium">{campaign.name}</TableCell>
                        <TableCell>
                          <CampaignStatusBadge status={campaign.status} />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {(campaign.status === 'Processando' || campaign.status === 'Concluída') ? (
                              <>
                                <Progress value={progress} className="w-40" />
                                <span className="text-xs text-muted-foreground">
                                  {campaign.stats.sent + campaign.stats.failed}/{campaign.stats.total}
                                </span>
                              </>
                            ) : (
                               <span className="text-sm text-muted-foreground">
                                {campaign.status === 'Agendada' ? `${campaign.stats.total} contatos` : (campaign.status === 'Falha' ? 'Falha no envio' : 'N/A')}
                               </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                            <span className='text-sm text-muted-foreground'>{campaign.stats.read} lidos / {campaign.stats.failed} falhas</span>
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
