'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  FileUp,
  MoreHorizontal,
  Search,
  PlusCircle,
  LayoutGrid,
  List,
  ShoppingCart,
  CreditCard,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AddSupplierDialog } from '@/components/dashboard/fornecedores/add-supplier-dialog';
import { Supplier360Modal } from '@/components/dashboard/fornecedores/supplier-360-modal';
import { FornecedoresKanban, type Payable, type PurchaseOrder } from '@/components/dashboard/fornecedores/fornecedores-kanban';
import { cn } from '@/lib/utils';

// --- DATA STRUCTURES & MOCK DATA ---

type PaymentStatus = 'Em dia' | 'Atrasado' | 'Negociando';

export interface Note {
  id: string;
  date: string;
  text: string;
}

export interface Supplier {
  id: string;
  name: string;
  document: string; // CNPJ/CPF
  totalPaidLast12Months: number;
  avgPaymentTerm: number; // in days
  paymentStatus: PaymentStatus;
  defaultPaymentCondition?: string;
  bankAccount?: string;
  notes: Note[];
}

const initialSuppliers: Supplier[] = [
  {
    id: 'FORN-001',
    name: 'Componentes Eletrônicos S.A.',
    document: '12.345.678/0001-90',
    totalPaidLast12Months: 150000.0,
    avgPaymentTerm: 45,
    paymentStatus: 'Em dia',
    defaultPaymentCondition: '30/60/90 dias',
    bankAccount: '1234-5 / 67890-1',
    notes: [
      { id: 'N1', date: '2024-07-20T14:00:00Z', text: 'Negociado novo lote de componentes com 5% de desconto.'}
    ]
  },
  {
    id: 'FORN-002',
    name: 'Embalagens Criativas Ltda.',
    document: '23.456.789/0001-01',
    totalPaidLast12Months: 35000.75,
    avgPaymentTerm: 28,
    paymentStatus: 'Atrasado',
    defaultPaymentCondition: '28 dias líquidos',
    notes: [],
  },
  {
    id: 'FORN-003',
    name: 'Transportadora Rápida Express',
    document: '34.567.890/0001-12',
    totalPaidLast12Months: 78000.0,
    avgPaymentTerm: 21,
    paymentStatus: 'Em dia',
    notes: [],
  },
  {
    id: 'FORN-004',
    name: 'Marketing Digital Pro',
    document: '45.678.901/0001-23',
    totalPaidLast12Months: 60000.0,
    avgPaymentTerm: 15,
    paymentStatus: 'Negociando',
    defaultPaymentCondition: '15 dias',
    notes: [],
  },
];


const initialPayables: Payable[] = [
    { id: 'PAY-001', supplierId: 'FORN-002', supplierName: 'Embalagens Criativas Ltda.', amount: 1500.00, dueDate: '2024-07-28', status: 'Vencidas' },
    { id: 'PAY-002', supplierId: 'FORN-001', supplierName: 'Componentes Eletrônicos S.A.', amount: 12000.50, dueDate: '2024-08-05', status: 'A Vencer' },
    { id: 'PAY-003', supplierId: 'FORN-003', supplierName: 'Transportadora Rápida Express', amount: 4500.00, dueDate: '2024-08-10', status: 'A Vencer' },
    { id: 'PAY-004', supplierId: 'FORN-004', supplierName: 'Marketing Digital Pro', amount: 2000.00, dueDate: '2024-08-15', status: 'Pagamento Agendado' },
    { id: 'PAY-005', supplierId: 'FORN-001', supplierName: 'Componentes Eletrônicos S.A.', amount: 30000.00, dueDate: '2024-08-20', status: 'NF-e Recebida' },
    { id: 'PAY-006', supplierId: 'FORN-002', supplierName: 'Embalagens Criativas Ltda.', amount: 800.00, dueDate: '2024-07-20', status: 'Vencidas' },
];

const initialPurchaseOrders: PurchaseOrder[] = [
    { id: 'OC-101', supplierId: 'FORN-001', supplierName: 'Componentes Eletrônicos S.A.', expectedDate: '2024-08-15', status: 'Ordem de Compra Emitida' },
    { id: 'OC-102', supplierId: 'FORN-003', supplierName: 'Transportadora Rápida Express', expectedDate: '2024-08-10', status: 'Em Trânsito' },
    { id: 'OC-103', supplierId: 'FORN-002', supplierName: 'Embalagens Criativas Ltda.', expectedDate: '2024-08-20', status: 'Recebido (A Lançar NF-e)' },
    { id: 'OC-104', supplierId: 'FORN-004', supplierName: 'Marketing Digital Pro', expectedDate: '2024-08-25', status: 'Orçamento Solicitado' },
];

// --- HELPER FUNCTIONS & COMPONENTS ---

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

const PaymentStatusBadge = ({ status }: { status: PaymentStatus }) => {
  const variants: Record<PaymentStatus, string> = {
    'Em dia': 'bg-green-100 text-green-800 border-green-200',
    Atrasado: 'bg-red-100 text-red-800 border-red-200',
    Negociando: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  };
  return <Badge className={cn("whitespace-nowrap", variants[status])}>{status}</Badge>;
};

// --- MAIN PAGE COMPONENT ---

export default function FornecedoresPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [payables, setPayables] = useState<Payable[]>(initialPayables);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(initialPurchaseOrders);

  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [kanbanView, setKanbanView] = useState<'pagamentos' | 'compras'>('pagamentos');

  const [searchTerm, setSearchTerm] = useState('');
  const [isAddSupplierOpen, setAddSupplierOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.document.includes(searchTerm)
  );
  
  const handleViewDetails = (supplierId: string) => {
    const supplier = suppliers.find(s => s.id === supplierId);
    if(supplier) setSelectedSupplier(supplier);
  };

  const handleAddSupplier = (newSupplierData: Omit<Supplier, 'id' | 'totalPaidLast12Months' | 'avgPaymentTerm' | 'paymentStatus' | 'notes'> & { initialNote?: string }) => {
    const newNotes: Note[] = [];
    if (newSupplierData.initialNote && newSupplierData.initialNote.trim() !== '') {
        newNotes.push({
            id: `NOTE-${Date.now()}`,
            date: new Date().toISOString(),
            text: newSupplierData.initialNote,
        });
    }
    
    const newSupplier: Supplier = {
      id: `FORN-${String(suppliers.length + 1).padStart(3, '0')}`,
      name: newSupplierData.name,
      document: newSupplierData.document,
      defaultPaymentCondition: newSupplierData.defaultPaymentCondition,
      bankAccount: newSupplierData.bankAccount,
      totalPaidLast12Months: 0,
      avgPaymentTerm: 0,
      paymentStatus: 'Em dia',
      notes: newNotes,
    };
    setSuppliers(current => [newSupplier, ...current]);
  };
  
  const handleAddNote = (supplierId: string, noteText: string) => {
    const newNote: Note = {
      id: `NOTE-${Date.now()}`,
      date: new Date().toISOString(),
      text: noteText,
    };

    const updateSupplier = (prevSupplier: Supplier | null) => {
      if (!prevSupplier) return null;
      return {
        ...prevSupplier,
        notes: [newNote, ...prevSupplier.notes],
      };
    };

    setSuppliers(prevSuppliers => 
      prevSuppliers.map(s => 
        s.id === supplierId ? updateSupplier(s) as Supplier : s
      )
    );

    setSelectedSupplier(prev => updateSupplier(prev));
  };

  const handleEditSupplier = (supplier: Supplier) => {
    alert(`Editar fornecedor: ${supplier.name}`);
  };

  const handleDeleteSupplier = (supplierId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este fornecedor?')) {
        setSuppliers(prev => prev.filter(s => s.id !== supplierId));
    }
  };


  return (
    <>
      <Supplier360Modal
        supplier={selectedSupplier}
        isOpen={!!selectedSupplier}
        onOpenChange={(isOpen) => !isOpen && setSelectedSupplier(null)}
        onAddNote={handleAddNote}
      />
      <AddSupplierDialog
        isOpen={isAddSupplierOpen}
        onOpenChange={setAddSupplierOpen}
        onAddSupplier={handleAddSupplier}
      />
      <div className="flex flex-col gap-8">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Fornecedores
          </h1>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <FileUp className="mr-2" />
              Importar NF-e
            </Button>
            <Button onClick={() => setAddSupplierOpen(true)}>
              <PlusCircle className="mr-2" />
              Novo Fornecedor
            </Button>
          </div>
        </header>

        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="relative w-full sm:max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                        placeholder="Buscar por nome ou CNPJ/CPF..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                     <div className="flex items-center gap-2 flex-wrap">
                        <Button
                          variant={view === 'list' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setView('list')}
                        >
                          <List className="mr-2" />
                          Lista
                        </Button>
                        <Button
                          variant={view === 'kanban' && kanbanView === 'pagamentos' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => { setView('kanban'); setKanbanView('pagamentos'); }}
                        >
                          <CreditCard className="mr-2" />
                          Pagamentos
                        </Button>
                        <Button
                          variant={view === 'kanban' && kanbanView === 'compras' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => { setView('kanban'); setKanbanView('compras'); }}
                        >
                          <ShoppingCart className="mr-2" />
                          Compras
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
            {view === 'list' ? (
                <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead className="hidden md:table-cell">Status Pagamento</TableHead>
                    <TableHead className="text-right hidden sm:table-cell">Prazo Médio</TableHead>
                    <TableHead className="text-right hidden lg:table-cell">Total Pago (12m)</TableHead>
                    <TableHead>
                        <span className="sr-only">Ações</span>
                    </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredSuppliers.map((supplier) => (
                    <TableRow key={supplier.id} onClick={() => handleViewDetails(supplier.id)} className="cursor-pointer">
                        <TableCell>
                        <div className="font-medium">{supplier.name}</div>
                        <div className="text-xs text-muted-foreground">
                            {supplier.document}
                        </div>
                        <div className="text-xs text-muted-foreground md:hidden mt-1">
                            <PaymentStatusBadge status={supplier.paymentStatus} />
                        </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                        <PaymentStatusBadge status={supplier.paymentStatus} />
                        </TableCell>
                        <TableCell className="text-right hidden sm:table-cell">
                        {supplier.avgPaymentTerm} dias
                        </TableCell>
                        <TableCell className="text-right hidden lg:table-cell">
                        {formatCurrency(supplier.totalPaidLast12Months)}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu onClick={(e) => e.stopPropagation()}>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Ações</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleViewDetails(supplier.id)}>Ver Detalhes</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditSupplier(supplier)}>Editar</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-500" onClick={() => handleDeleteSupplier(supplier.id)}>
                                Excluir Fornecedor
                            </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
                </div>
            ) : (
                <FornecedoresKanban 
                    viewMode={kanbanView}
                    payables={payables}
                    setPayables={setPayables}
                    purchaseOrders={purchaseOrders}
                    setPurchaseOrders={setPurchaseOrders}
                    onViewDetails={handleViewDetails}
                    onEdit={handleEditSupplier}
                    onDelete={handleDeleteSupplier}
                />
            )}
            </CardContent>
        </Card>
      </div>
    </>
  );
}
