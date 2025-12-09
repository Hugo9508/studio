'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { Save, RefreshCw, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EvolutionApiDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  isConnected: boolean;
  setConnected: (isConnected: boolean) => void;
}

interface LogEntry {
  date: string;
  message: string;
  status: 'Sucesso' | 'Falha' | 'Info';
}

const LogStatusBadge = ({ status }: { status: LogEntry['status'] }) => {
    const variants: { [key: string]: string } = {
      'Sucesso': 'bg-green-100 text-green-800 border-green-200',
      'Falha': 'bg-red-100 text-red-800 border-red-200',
      'Info': 'bg-blue-100 text-blue-800 border-blue-200',
    };
    return <Badge className={cn('text-xs', variants[status])}>{status}</Badge>;
};

export function EvolutionApiDialog({ isOpen, onOpenChange, isConnected, setConnected }: EvolutionApiDialogProps) {
  const [instanceName, setInstanceName] = useState('Maya');
  const [instanceId, setInstanceId] = useState('094CCD8D5FE7-47E6-9870-76BC9CA76EEE');
  const [phoneNumber, setPhoneNumber] = useState('554797521802');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isTesting, setIsTesting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLogs([{
        date: new Date().toISOString(),
        message: 'Popup de configuração aberto.',
        status: 'Info',
      }]);
    }
  }, [isOpen]);

  const addLog = (message: string, status: LogEntry['status']) => {
    setLogs(prev => [{ date: new Date().toISOString(), message, status }, ...prev]);
  };

  const handleTestConnection = () => {
    setIsTesting(true);
    addLog('Testando conexão com a instância...', 'Info');
    
    setTimeout(() => {
      const success = Math.random() > 0.3; // Simulate success or failure
      if (success) {
        addLog('Conexão bem-sucedida!', 'Sucesso');
        setConnected(true);
      } else {
        addLog('Falha ao autenticar. Verifique os dados.', 'Falha');
        setConnected(false);
      }
      setIsTesting(false);
    }, 1500);
  };

  const handleSave = () => {
    setIsSaving(true);
    addLog('Salvando configuração...', 'Info');

    setTimeout(() => {
        addLog('Configuração salva com sucesso!', 'Sucesso');
        setIsSaving(false);
        onOpenChange(false);
    }, 1000)
  };


  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Configurar API Evolution</DialogTitle>
          <DialogDescription>
            Insira os dados da sua instância para ativar a integração com campanhas, clientes e automações.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 pt-4">
             <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="instanceName">Nome da Instância</Label>
                    <Input id="instanceName" value={instanceName} onChange={e => setInstanceName(e.target.value)} placeholder="Ex: MinhaInstancia" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="instanceId">ID da Instância</Label>
                    <Input id="instanceId" value={instanceId} onChange={e => setInstanceId(e.target.value)} placeholder="ID fornecido pela API" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Número de Telefone</Label>
                    <Input id="phoneNumber" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} placeholder="Ex: 5511999998888" />
                </div>
            </div>
            <div className='space-y-4'>
                <h4 className='text-sm font-medium'>Log de Conexão</h4>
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
        <DialogFooter className="pt-6">
            <Button variant="outline" onClick={handleTestConnection} disabled={isTesting || isSaving}>
                {isTesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                Testar Conexão
            </Button>
            <Button onClick={handleSave} disabled={isTesting || isSaving}>
                {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Salvar Configuração
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
