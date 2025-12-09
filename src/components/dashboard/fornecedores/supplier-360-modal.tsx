'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Supplier, Note } from '@/app/dashboard/fornecedores/page';
import { Button } from '@/components/ui/button';
import { CreditCard } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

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

export const Supplier360Modal = ({
  supplier,
  isOpen,
  onOpenChange,
  onAddNote,
}: {
  supplier: Supplier | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAddNote: (supplierId: string, noteText: string) => void;
}) => {
    const [newNote, setNewNote] = useState('');

    if (!supplier) return null;

    const handleAddNote = () => {
        if (newNote.trim()) {
            onAddNote(supplier.id, newNote);
            setNewNote('');
        }
    };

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
                <Tabs defaultValue="contato">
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
                         <div className="space-y-4">
                            <div className="space-y-2">
                                <Textarea 
                                    placeholder="Adicionar uma nova nota sobre a negociação..."
                                    value={newNote}
                                    onChange={(e) => setNewNote(e.target.value)}
                                />
                                <Button onClick={handleAddNote} size="sm">Salvar Nota</Button>
                            </div>
                            <Separator />
                            <div className="space-y-3 max-h-60 overflow-y-auto pr-4">
                                {supplier.notes.length > 0 ? (
                                    supplier.notes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(note => (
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
                        <p className="text-muted-foreground">Formulário de edição rápida dos dados do fornecedor.</p>
                    </TabsContent>
                </Tabs>
                </div>
            </DialogContent>
        </Dialog>
    )
}
