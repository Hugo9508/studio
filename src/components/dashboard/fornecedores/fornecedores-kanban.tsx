'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Dispatch, SetStateAction } from 'react';

// --- TYPES FOR KANBAN ---

export type PayableStatus = 'NF-e Recebida' | 'A Vencer' | 'Vencidas' | 'Pagamento Agendado';
export interface Payable {
  id: string;
  supplierId: string;
  supplierName: string;
  amount: number;
  dueDate: string; // ISO date
  status: PayableStatus;
}

export type PurchaseOrderStatus = 'Orçamento Solicitado' | 'Ordem de Compra Emitida' | 'Em Trânsito' | 'Recebido (A Lançar NF-e)';
export interface PurchaseOrder {
    id: string;
    supplierId: string;
    supplierName: string;
    expectedDate: string; // ISO date
    status: PurchaseOrderStatus;
}

type KanbanItem = Payable | PurchaseOrder;
type ItemStatus = PayableStatus | PurchaseOrderStatus;

// --- CONFIGURATION FOR EACH KANBAN VIEW ---

const kanbanConfigs = {
    pagamentos: {
        columns: ['NF-e Recebida', 'A Vencer', 'Vencidas', 'Pagamento Agendado'] as PayableStatus[],
        renderCard: (item: Payable) => (
            <>
                <CardHeader className="p-3 pb-2">
                    <CardTitle className="text-base">{item.supplierName}</CardTitle>
                </CardHeader>
                <CardContent className="p-3 pt-0 text-sm">
                    <p className="font-bold">{formatCurrency(item.amount)}</p>
                    <p className="text-muted-foreground">Vence em: {formatDate(item.dueDate)}</p>
                </CardContent>
            </>
        )
    },
    compras: {
        columns: ['Orçamento Solicitado', 'Ordem de Compra Emitida', 'Em Trânsito', 'Recebido (A Lançar NF-e)'] as PurchaseOrderStatus[],
        renderCard: (item: PurchaseOrder) => (
            <>
                <CardHeader className="p-3 pb-2">
                    <CardTitle className="text-base">{item.supplierName}</CardTitle>
                </CardHeader>
                <CardContent className="p-3 pt-0 text-sm">
                    <p className="font-bold">{item.id}</p>
                    <p className="text-muted-foreground">Previsto para: {formatDate(item.expectedDate)}</p>
                </CardContent>
            </>
        )
    }
};

// --- HELPER FUNCTIONS ---

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR', {timeZone: 'UTC'});
};


// --- MAIN COMPONENT ---

interface FornecedoresKanbanProps {
    viewMode: 'pagamentos' | 'compras';
    payables: Payable[];
    setPayables: Dispatch<SetStateAction<Payable[]>>;
    purchaseOrders: PurchaseOrder[];
    setPurchaseOrders: Dispatch<SetStateAction<PurchaseOrder[]>>;
    onViewDetails: (supplierId: string) => void;
}

export const FornecedoresKanban = ({
    viewMode,
    payables,
    setPayables,
    purchaseOrders,
    setPurchaseOrders,
    onViewDetails,
}: FornecedoresKanbanProps) => {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const config = kanbanConfigs[viewMode];
  const items = viewMode === 'pagamentos' ? payables : purchaseOrders;
  const setItems = viewMode === 'pagamentos' ? setPayables as Dispatch<SetStateAction<KanbanItem[]>> : setPurchaseOrders as Dispatch<SetStateAction<KanbanItem[]>>;

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, itemId: string) => {
    setDraggedItem(itemId);
    e.dataTransfer.setData('text/plain', itemId);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, newStatus: ItemStatus) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('text/plain');
    setItems(currentItems => 
        currentItems.map(p => p.id === itemId ? { ...p, status: newStatus } : p)
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {config.columns.map((status) => (
        <div
          key={status}
          className="flex flex-col gap-4"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, status)}
        >
          <h3 className="font-semibold text-lg px-2">{status} ({items.filter(p => p.status === status).length})</h3>
          <div className="bg-muted/50 rounded-lg p-2 flex flex-col gap-3 min-h-[200px]">
            {items
              .filter((p) => p.status === status)
              .map((item) => (
                <Card
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item.id)}
                  onDragEnd={handleDragEnd}
                  onClick={() => onViewDetails(item.supplierId)}
                  className={cn(
                    "cursor-grab hover:bg-card/80",
                    draggedItem === item.id ? "opacity-50" : "opacity-100"
                  )}
                >
                  {viewMode === 'pagamentos' ? config.renderCard(item as Payable) : config.renderCard(item as PurchaseOrder)}
                </Card>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};
