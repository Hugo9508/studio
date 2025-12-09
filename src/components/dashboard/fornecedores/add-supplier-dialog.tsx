'use client';

import { useState } from 'react';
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
import type { Supplier } from '@/app/dashboard/fornecedores/page';
import { Textarea } from '@/components/ui/textarea';

interface AddSupplierDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAddSupplier: (supplier: Omit<Supplier, 'id' | 'totalPaidLast12Months' | 'avgPaymentTerm' | 'paymentStatus' | 'notes'> & { initialNote?: string }) => void;
}

export function AddSupplierDialog({ isOpen, onOpenChange, onAddSupplier }: AddSupplierDialogProps) {
  const [name, setName] = useState('');
  const [document, setDocument] = useState('');
  const [defaultPaymentCondition, setDefaultPaymentCondition] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [initialNote, setInitialNote] = useState('');

  const handleReset = () => {
    setName('');
    setDocument('');
    setDefaultPaymentCondition('');
    setBankAccount('');
    setInitialNote('');
  }

  const handleSubmit = () => {
    if (name && document) {
      onAddSupplier({ name, document, defaultPaymentCondition, bankAccount, initialNote });
      onOpenChange(false);
      handleReset();
    } else {
      alert('Por favor, preencha os campos obrigatórios (Nome e Documento).');
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
        handleReset();
    }
    onOpenChange(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Adicionar Novo Fornecedor</DialogTitle>
          <DialogDescription>
            Preencha os dados fiscais e de pagamento do novo fornecedor.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nome/Razão*
            </Label>
            <Input id="name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" placeholder="Nome do Fornecedor"/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="document" className="text-right">
              CNPJ/CPF*
            </Label>
            <Input id="document" value={document} onChange={e => setDocument(e.target.value)} className="col-span-3" placeholder="00.000.000/0001-00"/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="paymentCondition" className="text-right">
              Cond. Pagto
            </Label>
            <Input id="paymentCondition" value={defaultPaymentCondition} onChange={e => setDefaultPaymentCondition(e.target.value)} className="col-span-3" placeholder="Ex: 30/60/90 dias"/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="bankAccount" className="text-right">
              Conta Bancária
            </Label>
            <Input id="bankAccount" value={bankAccount} onChange={e => setBankAccount(e.target.value)} className="col-span-3" placeholder="Ag: 0001, C/C: 12345-6"/>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="initialNote" className="text-right pt-2">
                Nota Inicial
            </Label>
            <Textarea
                id="initialNote"
                value={initialNote}
                onChange={e => setInitialNote(e.target.value)}
                className="col-span-3"
                placeholder="Ex: Negociado desconto de 10% no primeiro pedido..."
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button type="submit" onClick={handleSubmit}>Salvar Fornecedor</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
