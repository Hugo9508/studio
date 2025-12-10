
'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CheckCircle2, AlertTriangle, XCircle, Settings, Rss, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EvolutionApiDialog } from '@/components/dashboard/integracoes/evolution-api-dialog';
import { N8nDialog } from '@/components/dashboard/integracoes/n8n-dialog';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';


const otherIntegrations = [
  {
    name: 'Marketplace X',
    status: 'Ativo',
    description: 'Sincronizando pedidos e estoque.',
  },
  {
    name: 'Conta Azul Contabilidade',
    status: 'Ativo',
    description: 'Enviando notas fiscais e financeiro.',
  },
  {
    name: 'Correios',
    status: 'Ativo',
    description: 'Cálculo de frete e rastreamento.',
  },
  {
    name: 'Banco Inter',
    status: 'Falha Crítica',
    description: 'Não foi possível conciliar extrato.',
  },
];

const logs = [
  {
    event: 'Pedido #12345 Criado',
    system: 'Marketplace X',
    date: '2024-07-29 10:00',
    status: 'Sucesso',
  },
  {
    event: 'NF-e #876 Emitida',
    system: 'Fiscal',
    date: '2024-07-29 10:01',
    status: 'Sucesso',
  },
  {
    event: 'Webhook \'nfe_issued\' Enviado',
    system: 'n8n',
    date: '2024-07-29 10:01',
    status: 'Sucesso',
  },
  {
    event: 'Conciliação Bancária',
    system: 'Banco Inter',
    date: '2024-07-29 09:30',
    status: 'Falha',
  },
  {
    event: 'Sincronização de Estoque',
    system: 'Marketplace X',
    date: '2024-07-29 09:00',
    status: 'Atraso',
  },
];

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case 'Ativo':
      return <CheckCircle2 className="h-5 w-5 text-green-500" />;
    case 'Falha Crítica':
      return <XCircle className="h-5 w-5 text-red-500" />;
    case 'Pendente':
      return <AlertTriangle className="h-5 w-5 text-gray-500" />;
    default:
      return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
  }
};

const LogStatusBadge = ({ status }: { status: string }) => {
  const variants: { [key: string]: string } = {
    'Sucesso': 'bg-green-100 text-green-800 border-green-200',
    'Falha': 'bg-red-100 text-red-800 border-red-200',
    'Atraso': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  };
  return <Badge className={cn('text-xs whitespace-nowrap', variants[status])}>{status}</Badge>;
};

const payloadExample = `{
  "campaign_id": "uuid-da-sua-campanha",
  "status": "COMPLETED",
  "stats": {
    "sent": 10,
    "read": 8,
    "failed": 2
  }
}`;

export default function IntegracoesPage() {
  const [isEvolutionDialogOpen, setEvolutionDialogOpen] = useState(false);
  const [isN8nDialogOpen, setN8nDialogOpen] = useState(false);
  const [isEvolutionConnected, setEvolutionConnected] = useState(true);
  const { toast } = useToast();

  const callbackUrl = typeof window !== 'undefined' ? `${window.location.origin}/api/n8n-callback` : '';
  const callbackSecret = process.env.N8N_CALLBACK_SECRET || 'secret-simplit-erp-7c6a9b4d';
  
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${label} copiado!`,
      description: 'O valor está na sua área de transferência.',
    });
  };

  return (
    <>
      <EvolutionApiDialog 
        isOpen={isEvolutionDialogOpen} 
        onOpenChange={setEvolutionDialogOpen} 
        isConnected={isEvolutionConnected}
        setConnected={setEvolutionConnected}
      />
      <N8nDialog
        isOpen={isN8nDialogOpen}
        onOpenChange={setN8nDialogOpen}
      />
      <div className="flex flex-col gap-8">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Minhas Integrações
        </h1>

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <CardTitle>Evolution API</CardTitle>
                        {isEvolutionConnected ? (
                            <div className="flex items-center gap-2 text-green-600 font-semibold text-sm">
                                <CheckCircle2 className="h-4 w-4" />
                                <span>Conectado</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 text-red-600 font-semibold text-sm">
                                <XCircle className="h-4 w-4" />
                                <span>Desconectado</span>
                            </div>
                        )}
                    </div>
                    <CardDescription className="pt-2">
                        Gerencie suas automações de WhatsApp para campanhas, notificações e atendimento.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        Instância: <span className="font-semibold text-foreground">Maya</span>
                    </p>
                </CardContent>
                <CardFooter>
                    <Button variant="outline" size="sm" className="ml-auto" onClick={() => setEvolutionDialogOpen(true)}>
                        <Settings className="mr-2 h-4 w-4" />
                        Configurar
                    </Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <CardTitle>n8n - Automações</CardTitle>
                        <Rss className="h-5 w-5 text-purple-500" />
                    </div>
                    <CardDescription className="pt-2">
                       Gerencie seus webhooks para conectar o Simplit ERP a centenas de outros serviços.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        Webhooks ativos: <span className="font-semibold text-foreground">3</span>
                    </p>
                </CardContent>
                <CardFooter>
                    <Button variant="outline" size="sm" className="ml-auto" onClick={() => setN8nDialogOpen(true)}>
                        <Settings className="mr-2 h-4 w-4" />
                        Gerenciar Webhooks
                    </Button>
                </CardFooter>
            </Card>

            <Card className="col-span-1 md:col-span-2 lg:col-span-1">
                <CardHeader>
                  <CardTitle>API de Callback de Campanhas</CardTitle>
                  <CardDescription>Use este webhook no n8n para atualizar o status das campanhas em tempo real.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="callback-url" className="text-xs">URL do Webhook (POST)</Label>
                    <div className="flex items-center gap-2">
                      <input id="callback-url" readOnly value={callbackUrl} className="w-full text-sm p-2 bg-muted rounded-md border" />
                      <Button variant="ghost" size="icon" onClick={() => copyToClipboard(callbackUrl, 'URL')}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                   <div>
                    <Label htmlFor="callback-secret" className="text-xs">Header: x-n8n-secret</Label>
                    <div className="flex items-center gap-2">
                       <input id="callback-secret" readOnly value={callbackSecret} className="w-full text-sm p-2 bg-muted rounded-md border" />
                       <Button variant="ghost" size="icon" onClick={() => copyToClipboard(callbackSecret, 'Chave secreta')}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs">Exemplo de Payload (JSON)</Label>
                    <pre className="text-xs p-2 bg-muted rounded-md border w-full overflow-x-auto"><code>{payloadExample}</code></pre>
                  </div>
                </CardContent>
            </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle>Log de Eventos Gerais</CardTitle>
              <CardDescription>
                Acompanhe as últimas sincronizações e eventos do sistema.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Evento</TableHead>
                      <TableHead className="hidden sm:table-cell">Sistema</TableHead>
                      <TableHead className="hidden md:table-cell">Data</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.map((log, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          <div className="flex flex-col">
                            <span>{log.event}</span>
                            <span className="text-xs text-muted-foreground sm:hidden">{log.system}</span>
                            <span className="text-xs text-muted-foreground md:hidden">{log.date}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">{log.system}</TableCell>
                        <TableCell className="hidden md:table-cell">{log.date}</TableCell>
                        <TableCell>
                          <LogStatusBadge status={log.status} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
}
