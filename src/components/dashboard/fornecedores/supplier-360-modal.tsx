'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Supplier } from '@/app/dashboard/fornecedores/page';
import { Button } from '@/components/ui/button';
import { CreditCard } from 'lucide-react';


export const Supplier360Modal = ({
  supplier,
  isOpen,
  onOpenChange,
}: {
  supplier: Supplier | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
    if (!supplier) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl p-0">
                <DialogHeader className="p-6 pb-4">
                    <div className="flex items-start justify-between">
                        <div>
                            <DialogTitle className="text-2xl mb-1">{supplier.name}</DialogTitle>
                            <p className="text-muted-foreground">{supplier.document}</p>
                        </div>
                        <Button>
                            <CreditCard className='mr-2' />
                            Agendar Pagamento
                        </Button>
                    </div>
                </DialogHeader>
                
                <Separator />
                
                <div className="p-6">
                <Tabs defaultValue="pagamentos">
                    <TabsList>
                        <TabsTrigger value="pagamentos">Pagamentos (Passivos)</TabsTrigger>
                        <TabsTrigger value="notas">Notas de Entrada</TabsTrigger>
                        <TabsTrigger value="contato">Contato/Negociação</TabsTrigger>
                        <TabsTrigger value="dados">Dados Cadastrais</TabsTrigger>
                    </TabsList>
                    <TabsContent value="pagamentos" className="mt-4">
                        <p className="text-muted-foreground">Lista de contas a pagar (abertas e pagas) aparecerá aqui.</p>
                    </TabsContent>
                    <TabsContent value="notas" className="mt-4">
                        <p className="text-muted-foreground">Lista de NF-es de compra importadas do XML.</p>
                    </TabsContent>
                    <TabsContent value="contato" className="mt-4">
                        <p className="text-muted-foreground">Histórico de interações e negociações com este fornecedor.</p>
                    </TabsContent>
                    <TabsContent value="dados" className="mt-4">
                        <p className="text-muted-foreground">Formulário de edição rápida dos dados do fornecedor.</p>
                    </TabsContent>
                </Tabs>
                </div>
            </DialogContent>
        </Dialog>
    )
}
