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
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
  } from "@/components/ui/collapsible"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CheckCircle2, AlertTriangle, XCircle, Save, Settings, ChevronsUpDown, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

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

const connectionLogs = [
    { date: "2024-07-30 10:05", message: "Conexão testada com sucesso.", status: "Sucesso"},
    { date: "2024-07-30 10:00", message: "Instância 'Maya' conectada.", status: "Sucesso"},
    { date: "2024-07-30 09:55", message: "Falha ao autenticar. Verifique a chave da API.", status: "Falha"},
]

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
  return <Badge className={cn('text-xs', variants[status])}>{status}</Badge>;
};

export default function IntegracoesPage() {
  const [isEvolutionOpen, setIsEvolutionOpen] = useState(false);
  const isEvolutionConnected = true; // Mock state

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline tracking-tight">
        Minhas Integrações
      </h1>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Collapsible asChild open={isEvolutionOpen} onOpenChange={setIsEvolutionOpen}>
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
                    <CardDescription>
                        Gerencie suas automações de WhatsApp para campanhas, notificações e atendimento.
                    </CardDescription>
                </CardHeader>
                <CardFooter className="justify-end gap-2">
                    <CollapsibleTrigger asChild>
                         <Button variant="outline" size="sm">
                            <ChevronsUpDown className="mr-2 h-4 w-4" />
                            {isEvolutionOpen ? 'Fechar' : 'Configurar'}
                        </Button>
                    </CollapsibleTrigger>
                </CardFooter>
                <CollapsibleContent>
                    <CardContent className="space-y-6 border-t pt-6">
                         <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="instanceName">Nome da Instância</Label>
                                <Input id="instanceName" defaultValue="Maya" placeholder="Ex: MinhaInstancia" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="instanceId">ID da Instância</Label>
                                <Input id="instanceId" defaultValue="094CCD8D5FE7-47E6-9870-76BC9CA76EEE" placeholder="ID fornecido pela API" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phoneNumber">Número de Telefone</Label>
                                <Input id="phoneNumber" defaultValue="554797521802" placeholder="Ex: 5511999998888" />
                            </div>
                        </div>
                        <div className='space-y-4'>
                            <h4 className='text-sm font-medium'>Log de Conexão</h4>
                            <div className='border rounded-lg max-h-40 overflow-y-auto'>
                                <Table>
                                    <TableBody>
                                        {connectionLogs.map((log, index) => (
                                            <TableRow key={index}>
                                                <TableCell className='text-xs text-muted-foreground w-[120px]'>{log.date}</TableCell>
                                                <TableCell className='text-xs'>{log.message}</TableCell>
                                                <TableCell className='text-right w-[80px]'><LogStatusBadge status={log.status} /></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="justify-end gap-2 border-t pt-6">
                        <Button variant="outline">
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Testar Conexão
                        </Button>
                        <Button>
                            <Save className="mr-2 h-4 w-4" />
                            Salvar Configuração
                        </Button>
                    </CardFooter>
                </CollapsibleContent>
            </Card>
        </Collapsible>

        {otherIntegrations.map((integration) => (
          <Card key={integration.name}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle>{integration.name}</CardTitle>
                <StatusIcon status={integration.status} />
              </div>
              <CardDescription className="pt-2">{integration.status}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {integration.description}
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" className="ml-auto">
                <Settings className="mr-2 h-4 w-4" />
                Configurar
              </Button>
            </CardFooter>
          </Card>
        ))}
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Evento</TableHead>
                  <TableHead>Sistema</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{log.event}</TableCell>
                    <TableCell>{log.system}</TableCell>
                    <TableCell>{log.date}</TableCell>
                    <TableCell>
                      <LogStatusBadge status={log.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
