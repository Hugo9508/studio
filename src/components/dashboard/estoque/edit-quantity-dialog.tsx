'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Product } from '@/app/dashboard/estoque/page';

interface EditQuantityDialogProps {
  product: Product | null;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (productId: string, newQuantity: number) => void;
}

export function EditQuantityDialog({ product, onOpenChange, onSave }: EditQuantityDialogProps) {
  const [quantity, setQuantity] = useState(0);

  useEffect(() => {
    if (product) {
      setQuantity(product.quantity);
    }
  }, [product]);

  const handleSave = () => {
    if (product && quantity >= 0) {
      onSave(product.id, quantity);
      onOpenChange(false);
    }
  };

  const isOpen = !!product;

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Editar Quantidade em Estoque</AlertDialogTitle>
          <AlertDialogDescription>
            Digite a nova quantidade para o produto <span className="font-semibold">{product?.name}</span>.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="py-4">
            <Label htmlFor="quantity" className="sr-only">
              Nova Quantidade
            </Label>
            <Input
              id="quantity"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="col-span-3 text-lg"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={handleSave}>Salvar Alteração</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
