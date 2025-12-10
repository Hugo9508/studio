'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  FileDown,
  LayoutGrid,
  List,
  MoreHorizontal,
  PlusCircle,
  Search,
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { AddCustomerDialog } from '@/components/dashboard/clientes/add-customer-dialog';
import { Customer360Modal } from '@/components/dashboard/clientes/customer-360-modal';
import type { Customer, Note, RelationshipStatus, BillingStatus } from '@/lib/mock-data/customers';
import { initialCustomers } from '@/lib/mock-data/customers';

// --- DATA STRUCTURES & MOCK DATA ---

const kanbanColumns: RelationshipStatus[] = [
  'Novo Lead',
  'Negociação',
  'Cliente Ativo',
  'Cliente Inativo',
];

// --- HELPER FUNCTIONS & COMPONENTS ---

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

export const formatDate = (dateString: string) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('pt-BR');
};

const BillingStatusBadge = ({ status }: { status: BillingStatus }) => {
  const variants: Record<BillingStatus, string> = {
    'Em dia': 'bg-green-100 text-green-800 border-green-200',
    Atrasado: 'bg-red-100 text-red-800 border-red-200',
    Pendente: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  };
  return <Badge className={variants[status]}>{status}</Badge>;
};

// --- VIEWS ---

const CustomerTable = ({
  customers,
  onViewDetails,
}: {
  customers: Customer[];
  onViewDetails: (customer: Customer) => void;
}) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Cliente</TableHead>
        <TableHead>Status Financeiro</TableHead>
        <TableHead>Status Relacionamento</TableHead>
        <TableHead className="text-right">Última Compra</TableHead>
        <TableHead className="text-right">Total Gasto</TableHead>
        <TableHead>
          <span className="sr-only">Ações</span>
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {customers.map((customer) => (
        <TableRow key={customer.id} onClick={() => onViewDetails(customer)} className="cursor-pointer">
          <TableCell>
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarImage src={customer.avatarUrl} alt={customer.name} />
                <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="grid gap-0.5">
                <div className="font-medium">{customer.name}</div>
                <div className="text-xs text-muted-foreground">
                  {customer.document}
                </div>
              </div>
            </div>
          </TableCell>
          <TableCell>
            <BillingStatusBadge status={customer.billingStatus} />
          </TableCell>
          <TableCell>{customer.relationshipStatus}</TableCell>
          <TableCell className="text-right">
            {formatDate(customer.lastPurchase)}
          </TableCell>
          <TableCell className="text-right">
            {formatCurrency(customer.totalSpent)}
          </TableCell>
          <TableCell className="text-right">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Ações</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => onViewDetails(customer)}>Ver Detalhes</DropdownMenuItem>
                <DropdownMenuItem>Editar</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-500">
                  Excluir Cliente
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

const CustomerKanban = ({
  customers,
  onViewDetails,
  onDrop,
}: {
  customers: Customer[];
  onViewDetails: (customer: Customer) => void;
  onDrop: (customerId: string, newStatus: RelationshipStatus) => void;
}) => {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, customerId: string) => {
    setDraggedItem(customerId);
    e.dataTransfer.setData('text/plain', customerId);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, status: RelationshipStatus) => {
    e.preventDefault();
    const customerId = e.dataTransfer.getData('text/plain');
    onDrop(customerId, status);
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
          <h3 className="font-semibold text-lg px-2">{status} ({customers.filter(c => c.relationshipStatus === status).length})</h3>
          <div className="bg-muted/50 rounded-lg p-2 flex flex-col gap-3 min-h-[200px]">
            {customers
              .filter((c) => c.relationshipStatus === status)
              .map((customer) => (
                <Card
                  key={customer.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, customer.id)}
                  onDragEnd={handleDragEnd}
                  onClick={() => onViewDetails(customer)}
                  className={cn(
                    "cursor-grab hover:bg-card/80",
                    draggedItem === customer.id ? "opacity-50" : "opacity-100"
                  )}
                >
                  <CardHeader className="p-4">
                    <CardTitle className="text-base flex items-center justify-between">
                      <span>{customer.name}</span>
                      {customer.billingStatus === 'Atrasado' && (
                          <div className="w-3 h-3 bg-red-500 rounded-full" title="Cobrança Pendente"></div>
                      )}
                    </CardTitle>
                    <CardDescription>{customer.document}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---

export default function ClientesPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isAddCustomerOpen, setAddCustomerOpen] = useState(false);

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.document.includes(searchTerm)
  );

  const handleViewDetails = (customer: Customer) => {
    setSelectedCustomer(customer);
  };
  
  const handleDrop = (customerId: string, newStatus: RelationshipStatus) => {
    setCustomers((prevCustomers) =>
      prevCustomers.map((c) =>
        c.id === customerId ? { ...c, relationshipStatus: newStatus } : c
      )
    );
  };

  const handleAddCustomer = (newCustomerData: Omit<Customer, 'id' | 'totalSpent' | 'lastPurchase' | 'billingStatus' | 'notes'> & { initialNote?: string }) => {
    const newNotes: Note[] = [];
    if (newCustomerData.initialNote && newCustomerData.initialNote.trim() !== '') {
        newNotes.push({
            id: `NOTE-${Date.now()}`,
            date: new Date().toISOString(),
            text: newCustomerData.initialNote,
        });
    }

    const newCustomer: Customer = {
      id: `CUST-${String(customers.length + 1).padStart(3, '0')}`,
      name: newCustomerData.name,
      email: newCustomerData.email,
      phone: newCustomerData.phone,
      document: newCustomerData.document,
      relationshipStatus: newCustomerData.relationshipStatus || 'Novo Lead',
      totalSpent: 0,
      lastPurchase: '',
      billingStatus: 'Pendente',
      notes: newNotes,
    };
    setCustomers(current => [newCustomer, ...current]);
  };
  
  const handleAddNote = (customerId: string, noteText: string) => {
    const newNote: Note = {
      id: `NOTE-${Date.now()}`,
      date: new Date().toISOString(),
      text: noteText,
    };

    const updateCustomer = (prevCustomer: Customer | null) => {
      if (!prevCustomer) return null;
      return {
        ...prevCustomer,
        notes: [newNote, ...prevCustomer.notes],
      };
    };

    setCustomers(prevCustomers => 
      prevCustomers.map(c => 
        c.id === customerId ? updateCustomer(c) as Customer : c
      )
    );

    setSelectedCustomer(prev => updateCustomer(prev));
  };


  return (
    <>
      <Customer360Modal 
        customer={selectedCustomer}
        isOpen={!!selectedCustomer}
        onOpenChange={(isOpen) => !isOpen && setSelectedCustomer(null)}
        onAddNote={handleAddNote}
      />
       <AddCustomerDialog
        isOpen={isAddCustomerOpen}
        onOpenChange={setAddCustomerOpen}
        onAddCustomer={handleAddCustomer}
      />
      <div className="flex flex-col gap-8">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Clientes
          </h1>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <FileDown className="mr-2" />
              Exportar
            </Button>
            <Button onClick={() => setAddCustomerOpen(true)}>
              <PlusCircle className="mr-2" />
              Novo Cliente
            </Button>
          </div>
        </header>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nome ou documento..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={view === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView('list')}
                >
                  <List className="mr-2" />
                  Lista
                </Button>
                <Button
                  variant={view === 'kanban' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView('kanban')}
                >
                  <LayoutGrid className="mr-2" />
                  Kanban
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {view === 'list' ? (
              <CustomerTable customers={filteredCustomers} onViewDetails={handleViewDetails} />
            ) : (
              <CustomerKanban customers={filteredCustomers} onViewDetails={handleViewDetails} onDrop={handleDrop} />
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
