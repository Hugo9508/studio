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

        // SIMULAÇÃO: O n8n chama de volta após um tempo
        console.log("-----------------------------------------------------")
        console.log("PARA SIMULAR O CALLBACK DO N8N E ATUALIZAR O STATUS,")
        console.log("chame a função 'window.simulateN8nCallback' no console do navegador.")
        console.log("Ex: window.simulateN8nCallback({ campaign_id: '"+ campaignToAdd.id +"', status: 'Concluída', stats: { sent: "+ campaignToAdd.audience.length +", read: "+ Math.floor(campaignToAdd.audience.length * 0.8) +", failed: 0 } })")
        console.log("-----------------------------------------------------")
        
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

  // Efeito para receber atualizações da API de callback (simulado)
  useEffect(() => {
    // @ts-ignore
    window.simulateN8nCallback = (data) => {
       console.log('[N8N-CALLBACK] Simulação recebida para a Campanha:', data);
        setCampaigns(prevCampaigns => 
            prevCampaigns.map(c => {
                if (c.id === data.campaign_id) {
                    const newStats = { ...c.stats };
                    if(data.stats?.sent) newStats.sent += data.stats.sent;
                    if(data.stats?.read) newStats.read += data.stats.read;
                    if(data.stats?.failed) newStats.failed += data.stats.failed;

                    // Garante que o total enviado não ultrapasse o total da audiência
                    newStats.sent = Math.min(newStats.sent, newStats.total);
                    newStats.failed = Math.min(newStats.failed, newStats.total - newStats.sent);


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

    return () => {
      // @ts-ignore
        delete window.simulateN8nCallback;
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
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome da Campanha</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">Progresso</TableHead>
                    <TableHead className="hidden sm:table-cell">Estatísticas</TableHead>
                    <TableHead className="text-right hidden sm:table-cell">Data</TableHead>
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
                          <TableCell className="font-medium">
                            <div className="flex flex-col">
                              <span>{campaign.name}</span>
                              <div className="text-xs text-muted-foreground sm:hidden">
                                <span>{formatDate(campaign.createdAt)}</span>
                                <span className="mx-1">·</span>
                                <span>{campaign.stats.read} lidos / {campaign.stats.failed} falhas</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <CampaignStatusBadge status={campaign.status} />
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <div className="flex items-center gap-3">
                              {(campaign.status === 'Processando' || campaign.status === 'Concluída') ? (
                                <>
                                  <Progress value={progress} className="w-28" />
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
                          <TableCell className="hidden sm:table-cell">
                              <span className='text-sm text-muted-foreground'>{campaign.stats.read} lidos / {campaign.stats.failed} falhas</span>
                          </TableCell>
                          <TableCell className="text-right hidden sm:table-cell">
                            {formatDate(campaign.createdAt)}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
