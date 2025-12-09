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
import type { Product } from '@/app/dashboard/estoque/page';

interface ConfigureThresholdDialogProps {
  product: Product | null;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (productId: string, newThreshold: number) => void;
}

export function ConfigureThresholdDialog({ product, onOpenChange, onSave }: ConfigureThresholdDialogProps) {
  const [threshold, setThreshold] = useState(0);

  useEffect(() => {
    if (product) {
      setThreshold(product.lowStockThreshold);
    }
  }, [product]);

  const handleSave = () => {
    if (product && threshold >= 0) {
      onSave(product.id, threshold);
      onOpenChange(false);
    }
  };

  const isOpen = !!product;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Configurar Alerta de Estoque</DialogTitle>
          <DialogDescription>
            Defina a quantidade mínima para o produto{' '}
            <span className="font-semibold">{product?.name}</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="threshold" className="text-right">
              Alerta Mínimo
            </Label>
            <Input
              id="threshold"
              type="number"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
