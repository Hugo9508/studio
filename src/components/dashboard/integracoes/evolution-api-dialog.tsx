'use client';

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
import { Save, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EvolutionApiDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const connectionLogs = [
    { date: "2024-07-30 10:05", message: "Conexão testada com sucesso.", status: "Sucesso"},
    { date: "2024-07-30 10:00", message: "Instância 'Maya' conectada.", status: "Sucesso"},
    { date: "2024-07-30 09:55", message: "Falha ao autenticar. Verifique a chave da API.", status: "Falha"},
];

const LogStatusBadge = ({ status }: { status: string }) => {
    const variants: { [key: string]: string } = {
      'Sucesso': 'bg-green-100 text-green-800 border-green-200',
      'Falha': 'bg-red-100 text-red-800 border-red-200',
    };
    return <Badge className={cn('text-xs', variants[status])}>{status}</Badge>;
};

export function EvolutionApiDialog({ isOpen, onOpenChange }: EvolutionApiDialogProps) {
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
        </div>
        <DialogFooter className="pt-6">
            <Button variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                Testar Conexão
            </Button>
            <Button>
                <Save className="mr-2 h-4 w-4" />
                Salvar Configuração
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}