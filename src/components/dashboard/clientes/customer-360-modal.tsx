'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { Banknote, ShoppingCart, Calendar } from 'lucide-react';
import type { Customer } from '@/lib/mock-data/customers';
import { formatCurrency, formatDate } from '@/app/dashboard/clientes/page';

const formatDateTime = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
};

const DataField = ({ label, value }: { label: string, value: React.ReactNode }) => (
    <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium">{value || 'Não informado'}</p>
    </div>
);

export const Customer360Modal = ({
  customer,
  isOpen,
  onOpenChange,
  onAddNote,
}: {
  customer: Customer | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAddNote: (customerId: string, noteText: string) => void;
}) => {
    const [newNote, setNewNote] = useState('');

    if (!customer) return null;

    const handleAddNote = () => {
        if (newNote.trim()) {
            onAddNote(customer.id, newNote);
            setNewNote('');
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl p-0">
                <DialogHeader className="p-6 pb-2">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={customer.avatarUrl} />
                            <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <DialogTitle className="text-2xl mb-1">{customer.name}</DialogTitle>
                            <p className="text-muted-foreground">{customer.document} | {customer.email}</p>
                        </div>
                    </div>
                </DialogHeader>
                <div className="p-6 pt-2 grid grid-cols-3 gap-4">
                    <KpiCard title="Total Gasto" value={formatCurrency(customer.totalSpent)} icon={Banknote} />
                    <KpiCard title="Total de Compras" value="12" icon={ShoppingCart} />
                    <KpiCard title="Última Compra" value={formatDate(customer.lastPurchase)} icon={Calendar} />
                </div>
                <Separator />
                <div className="p-6">
                <Tabs defaultValue="atividades">
                    <TabsList>
                        <TabsTrigger value="atividades">Atividades</TabsTrigger>
                        <TabsTrigger value="dados">Dados Cadastrais</TabsTrigger>
                        <TabsTrigger value="transacoes">Transações</TabsTrigger>
                        <TabsTrigger value="notas">Notas Fiscais</TabsTrigger>
                    </TabsList>
                    <TabsContent value="atividades" className="mt-4">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Textarea 
                                    placeholder="Adicionar uma nova nota sobre a interação..."
                                    value={newNote}
                                    onChange={(e) => setNewNote(e.target.value)}
                                />
                                <Button onClick={handleAddNote} size="sm">Salvar Nota</Button>
                            </div>
                            <Separator />
                            <div className="space-y-3 max-h-60 overflow-y-auto pr-4">
                                {customer.notes.length > 0 ? (
                                    customer.notes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(note => (
                                        <div key={note.id} className="text-sm border-l-2 pl-3">
                                            <p className="text-muted-foreground">{formatDateTime(note.date)}</p>
                                            <p>{note.text}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted-foreground text-center">Nenhum registro de atividade.</p>
                                )}
                            </div>
                        </div>
                    </TabsContent>
                    <TabsContent value="dados" className="mt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                            <DataField label="Nome / Razão Social" value={customer.name} />
                            <DataField label="CNPJ / CPF" value={customer.document} />
                            <DataField label="E-mail" value={customer.email} />
                            <DataField label="Telefone" value={customer.phone} />
                            <DataField label="Status do Relacionamento" value={customer.relationshipStatus} />
                            <DataField label="Status Financeiro" value={customer.billingStatus} />
                        </div>
                    </TabsContent>
                    <TabsContent value="transacoes" className="mt-4">
                        <p className="text-muted-foreground">Histórico de vendas e pagamentos aparecerá aqui.</p>
                    </TabsContent>
                    <TabsContent value="notas" className="mt-4">
                        <p className="text-muted-foreground">Lista de NF-es emitidas para este cliente.</p>
                    </TabsContent>
                </Tabs>
                </div>
            </DialogContent>
        </Dialog>
    )
}
