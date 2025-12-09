'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export type PayableStatus = 'NF-e Recebida' | 'A Vencer' | 'Vencidas' | 'Pagamento Agendado';

export interface Payable {
  id: string;
  supplierId: string;
  supplierName: string;
  amount: number;
  dueDate: string; // ISO date
  status: PayableStatus;
}

const kanbanColumns: PayableStatus[] = ['NF-e Recebida', 'A Vencer', 'Vencidas', 'Pagamento Agendado'];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR', {timeZone: 'UTC'});
};


export const PayablesKanban = ({
    payables,
    setPayables,
    onViewDetails,
}: {
    payables: Payable[];
    setPayables: React.Dispatch<React.SetStateAction<Payable[]>>;
    onViewDetails: (supplierId: string) => void;
}) => {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, payableId: string) => {
    setDraggedItem(payableId);
    e.dataTransfer.setData('text/plain', payableId);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, newStatus: PayableStatus) => {
    e.preventDefault();
    const payableId = e.dataTransfer.getData('text/plain');
    setPayables(currentPayables => 
        currentPayables.map(p => p.id === payableId ? { ...p, status: newStatus } : p)
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kanbanColumns.map((status) => (
        <div
          key={status}
          className="flex flex-col gap-4"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, status)}
        >
          <h3 className="font-semibold text-lg px-2">{status} ({payables.filter(p => p.status === status).length})</h3>
          <div className="bg-muted/50 rounded-lg p-2 flex flex-col gap-3 min-h-[200px]">
            {payables
              .filter((p) => p.status === status)
              .map((payable) => (
                <Card
                  key={payable.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, payable.id)}
                  onDragEnd={handleDragEnd}
                  onClick={() => onViewDetails(payable.supplierId)}
                  className={cn(
                    "cursor-grab hover:bg-card/80",
                    draggedItem === payable.id ? "opacity-50" : "opacity-100"
                  )}
                >
                  <CardHeader className="p-3 pb-2">
                    <CardTitle className="text-base">{payable.supplierName}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-3 pt-0 text-sm">
                    <p className="font-bold">{formatCurrency(payable.amount)}</p>
                    <p className="text-muted-foreground">Vence em: {formatDate(payable.dueDate)}</p>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};
