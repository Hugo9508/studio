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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Customer } from '@/lib/mock-data/customers';
import { Textarea } from '@/components/ui/textarea';

type RelationshipStatus = Customer['relationshipStatus'];

interface AddCustomerDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAddCustomer: (customer: Omit<Customer, 'id' | 'totalSpent' | 'lastPurchase' | 'billingStatus' | 'notes' | 'createdAt'> & { initialNote?: string }) => void;
}

export function AddCustomerDialog({ isOpen, onOpenChange, onAddCustomer }: AddCustomerDialogProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [document, setDocument] = useState('');
  const [phone, setPhone] = useState('');
  const [relationshipStatus, setRelationshipStatus] = useState<RelationshipStatus>('Novo Lead');
  const [initialNote, setInitialNote] = useState('');

  const handleReset = () => {
    setName('');
    setEmail('');
    setDocument('');
    setPhone('');
    setRelationshipStatus('Novo Lead');
    setInitialNote('');
  }

  const handleSubmit = () => {
    if (name && email && document && phone) {
      onAddCustomer({ name, email, document, phone, relationshipStatus, initialNote });
      onOpenChange(false);
      handleReset();
    } else {
      alert('Por favor, preencha todos os campos obrigatórios.');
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
          <DialogTitle>Adicionar Novo Cliente</DialogTitle>
          <DialogDescription>
            Preencha os dados abaixo para cadastrar um novo cliente.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nome*
            </Label>
            <Input id="name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" placeholder="Nome ou Razão Social"/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email*
            </Label>
            <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="col-span-3" placeholder="contato@cliente.com"/>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right">
              Telefone*
            </Label>
            <Input id="phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="col-span-3" placeholder="5547999998888"/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="document" className="text-right">
              CNPJ/CPF*
            </Label>
            <Input id="document" value={document} onChange={e => setDocument(e.target.value)} className="col-span-3" placeholder="00.000.000/0001-00"/>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
              Status
            </Label>
             <Select value={relationshipStatus} onValueChange={(value) => setRelationshipStatus(value as RelationshipStatus)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione o status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Novo Lead">Novo Lead</SelectItem>
                    <SelectItem value="Negociação">Negociação</SelectItem>
                    <SelectItem value="Cliente Ativo">Cliente Ativo</SelectItem>
                    <SelectItem value="Cliente Inativo">Cliente Inativo</SelectItem>
                </SelectContent>
            </Select>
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
                placeholder="Ex: Contato feito na feira de negócios..."
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button type="submit" onClick={handleSubmit}>Salvar Cliente</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    