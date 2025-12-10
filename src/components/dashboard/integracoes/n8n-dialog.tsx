'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHeader,
  TableHead
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PlusCircle, Pencil, Trash2, Send, Loader2, Server } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Webhook {
  id: string;
  name: string;
  url: string;
  method: 'GET' | 'POST';
}

interface LogEntry {
  date: string;
  message: string;
  status: 'Sucesso' | 'Falha' | 'Info';
}

const initialWebhooks: Webhook[] = [
  { id: 'wh-1', name: 'Notificar Venda no Slack', url: 'https://n8n.example.com/webhook/slack-venda', method: 'POST' },
  { id: 'wh-2', name: 'Sincronizar Cliente com RDStation', url: 'https://n8n.example.com/webhook/rd-cliente', method: 'POST' },
  { id: 'wh-3', name: 'Consultar Status de Entrega', url: 'https://n8n.example.com/webhook/status-entrega', method: 'GET' },
];

const LogStatusBadge = ({ status }: { status: LogEntry['status'] }) => {
    const variants: { [key: string]: string } = {
      'Sucesso': 'bg-green-100 text-green-800 border-green-200',
      'Falha': 'bg-red-100 text-red-800 border-red-200',
      'Info': 'bg-blue-100 text-blue-800 border-blue-200',
    };
    return <Badge className={cn('text-xs', variants[status])}>{status}</Badge>;
};


export function N8nDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void; }) {
  const [webhooks, setWebhooks] = useState<Webhook[]>(initialWebhooks);
  const [editingWebhook, setEditingWebhook] = useState<Webhook | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [method, setMethod] = useState<'GET' | 'POST'>('POST');

  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isTestingId, setIsTestingId] = useState<string | null>(null);

  useEffect(() => {
    if (!isFormOpen) {
      setEditingWebhook(null);
      setName('');
      setUrl('');
      setMethod('POST');
    }
  }, [isFormOpen]);

  useEffect(() => {
    if (editingWebhook) {
      setName(editingWebhook.name);
      setUrl(editingWebhook.url);
      setMethod(editingWebhook.method);
      setIsFormOpen(true);
    }
  }, [editingWebhook]);

  const addLog = (message: string, status: LogEntry['status']) => {
    setLogs(prev => [{ date: new Date().toISOString(), message, status }, ...prev]);
  };

  const handleSave = () => {
    if (!name || !url) {
      alert('Nome e URL são obrigatórios.');
      return;
    }

    if (editingWebhook) {
      // Edit
      setWebhooks(webhooks.map(wh => wh.id === editingWebhook.id ? { ...wh, name, url, method } : wh));
      addLog(`Webhook '${name}' atualizado.`, 'Info');
    } else {
      // Add
      const newWebhook: Webhook = { id: `wh-${Date.now()}`, name, url, method };
      setWebhooks([...webhooks, newWebhook]);
      addLog(`Webhook '${name}' adicionado.`, 'Info');
    }
    setIsFormOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja apagar este webhook?')) {
        const whToDelete = webhooks.find(wh => wh.id === id);
        setWebhooks(webhooks.filter(wh => wh.id !== id));
        if (whToDelete) {
            addLog(`Webhook '${whToDelete.name}' apagado.`, 'Info');
        }
    }
  };

  const handleTest = (webhook: Webhook) => {
    setIsTestingId(webhook.id);
    addLog(`Testando webhook '${webhook.name}'...`, 'Info');

    setTimeout(() => {
      const success = Math.random() > 0.3;
      if (success) {
        addLog(`[${webhook.name}] Retorno recebido com sucesso (200 OK).`, 'Sucesso');
      } else {
        addLog(`[${webhook.name}] Falha ao conectar (Erro 500).`, 'Falha');
      }
      setIsTestingId(null);
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Gerenciar Webhooks n8n</DialogTitle>
          <DialogDescription>
            Adicione, edite e teste seus webhooks para automações.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
          {/* Coluna da Lista e Logs */}
          <div className="space-y-6">
            <div>
              <div className='flex justify-between items-center mb-2'>
                <h3 className="text-lg font-medium">Webhooks Cadastrados</h3>
                <Button size="sm" onClick={() => { setEditingWebhook(null); setIsFormOpen(true); }}>
                  <PlusCircle className="mr-2" />
                  Adicionar
                </Button>
              </div>
              <div className="border rounded-lg max-h-60 overflow-y-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nome</TableHead>
                            <TableHead className='text-right'>Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                    {webhooks.map((wh) => (
                        <TableRow key={wh.id}>
                        <TableCell>
                            <div className='font-medium'>{wh.name}</div>
                            <div className='text-xs text-muted-foreground'>{wh.method} - {wh.url}</div>
                        </TableCell>
                        <TableCell className="text-right">
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleTest(wh)} disabled={isTestingId === wh.id}>
                                {isTestingId === wh.id ? <Loader2 className="animate-spin" /> : <Send />}
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditingWebhook(wh)}>
                                <Pencil />
                            </Button>
                             <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600" onClick={() => handleDelete(wh.id)}>
                                <Trash2 />
                            </Button>
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
              </div>
            </div>
             <div className='space-y-2'>
                <h3 className='text-lg font-medium'>Log de Atividades</h3>
                <div className='border rounded-lg max-h-40 overflow-y-auto'>
                    <Table>
                        <TableBody>
                            {logs.map((log, index) => (
                                <TableRow key={index}>
                                    <TableCell className='text-xs text-muted-foreground w-[120px]'>{new Date(log.date).toLocaleTimeString('pt-BR')}</TableCell>
                                    <TableCell className='text-xs'>{log.message}</TableCell>
                                    <TableCell className='text-right w-[80px]'><LogStatusBadge status={log.status} /></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
          </div>

          {/* Coluna do Formulário */}
          <div className="border-l md:pl-8">
            <h3 className="text-lg font-medium mb-4">{editingWebhook ? 'Editar Webhook' : 'Adicionar Novo Webhook'}</h3>
            <div className={cn("space-y-4", !isFormOpen && "hidden")}>
                <div className="space-y-2">
                  <Label htmlFor="webhookName">Nome</Label>
                  <Input id="webhookName" value={name} onChange={e => setName(e.target.value)} placeholder="Ex: Notificar Venda" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="webhookUrl">URL</Label>
                  <Input id="webhookUrl" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://n8n.seuservidor.com/..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="webhookMethod">Método</Label>
                  <Select value={method} onValueChange={(v: 'GET' | 'POST') => setMethod(v)}>
                    <SelectTrigger id="webhookMethod">
                      <SelectValue placeholder="Selecione o método" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="POST">POST</SelectItem>
                      <SelectItem value="GET">GET</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsFormOpen(false)}>Cancelar</Button>
                  <Button onClick={handleSave}>Salvar</Button>
                </div>
              </div>
            
            {!isFormOpen && (
                <div className='flex flex-col items-center justify-center text-center text-muted-foreground h-full bg-muted/50 rounded-lg p-8'>
                    <Server className='h-10 w-10 mb-4'/>
                    <p className='font-semibold'>Selecione um webhook para editar ou clique em "Adicionar".</p>
                </div>
            )}
          </div>
        </div>
        <DialogFooter>
            <Button variant="secondary" onClick={() => onOpenChange(false)}>Fechar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
