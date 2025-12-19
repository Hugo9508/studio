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
import { useFirestore, useCollection } from '@/firebase';
import { collection, addDoc, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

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

export const formatDate = (dateString: string | undefined) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('pt-BR');
};

const BillingStatusBadge = ({ status }: { status: BillingStatus }) => {
  const variants: Record<BillingStatus, string> = {
    'Em dia': 'bg-green-100 text-green-800 border-green-200',
    Atrasado: 'bg-red-100 text-red-800 border-red-200',
    Pendente: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  };
  return <Badge className={cn("whitespace-nowrap", variants[status])}>{status}</Badge>;
};

// --- VIEWS ---

const CustomerTable = ({
  customers,
  onViewDetails,
  onEdit,
  onDelete,
}: {
  customers: Customer[];
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customerId: string) => void;
}) => (
  <div className="overflow-x-auto">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Cliente</TableHead>
          <TableHead className="hidden md:table-cell">Status Financeiro</TableHead>
          <TableHead className="hidden lg:table-cell">Relacionamento</TableHead>
          <TableHead className="text-right hidden sm:table-cell">Total Gasto</TableHead>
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
                   <div className="text-xs text-muted-foreground md:hidden">
                    <BillingStatusBadge status={customer.billingStatus} />
                  </div>
                </div>
              </div>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              <BillingStatusBadge status={customer.billingStatus} />
            </TableCell>
            <TableCell className="hidden lg:table-cell">{customer.relationshipStatus}</TableCell>
            <TableCell className="text-right hidden sm:table-cell">
              {formatCurrency(customer.totalSpent)}
            </TableCell>
            <TableCell className="text-right">
              <DropdownMenu onOpenChange={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Ações</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => onViewDetails(customer)}>Ver Detalhes</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(customer)}>Editar</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-500" onClick={() => onDelete(customer.id)}>
                    Excluir Cliente
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

const CustomerKanban = ({
  customers,
  onViewDetails,
  onDrop,
  onEdit,
  onDelete,
}: {
  customers: Customer[];
  onViewDetails: (customer: Customer) => void;
  onDrop: (customerId: string, newStatus: RelationshipStatus) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customerId: string) => void;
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
                  className={cn(
                    "cursor-grab hover:bg-card/80",
                    draggedItem === customer.id ? "opacity-50" : "opacity-100"
                  )}
                >
                  <CardHeader className="p-4 relative">
                    <div className="absolute top-2 right-2">
                       <DropdownMenu onClick={(e) => e.stopPropagation()}>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Ações</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => onViewDetails(customer)}>Ver Detalhes</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onEdit(customer)}>Editar</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-500" onClick={() => onDelete(customer.id)}>
                              Excluir Cliente
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <CardTitle className="text-base flex items-center justify-between pr-8" onClick={() => onViewDetails(customer)}>
                      <span>{customer.name}</span>
                      {customer.billingStatus === 'Atrasado' && (
                          <div className="w-3 h-3 bg-red-500 rounded-full" title="Cobrança Pendente"></div>
                      )}
                    </CardTitle>
                    <CardDescription onClick={() => onViewDetails(customer)}>{customer.document}</CardDescription>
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
  const firestore = useFirestore();
  const { toast } = useToast();
  const customersCollection = collection(firestore, 'customers');
  const [snapshot, loading, error] = useCollection(customersCollection);
  
  const customers: Customer[] = snapshot ? snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Customer)) : [];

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
  
  const handleDrop = async (customerId: string, newStatus: RelationshipStatus) => {
    const customerDoc = doc(firestore, 'customers', customerId);
    try {
      await updateDoc(customerDoc, { relationshipStatus: newStatus });
    } catch(e) {
      console.error("Error updating customer status: ", e);
      toast({
        variant: 'destructive',
        title: 'Erro ao mover cliente',
        description: 'Não foi possível atualizar o status do cliente.'
      })
    }
  };

  const handleAddCustomer = async (newCustomerData: Omit<Customer, 'id' | 'totalSpent' | 'lastPurchase' | 'billingStatus' | 'notes' | 'createdAt'>) => {
    const newCustomer: Omit<Customer, 'id'> = {
      ...newCustomerData,
      totalSpent: 0,
      lastPurchase: '',
      billingStatus: 'Pendente',
      notes: [],
      createdAt: serverTimestamp(),
    };
    try {
      await addDoc(customersCollection, newCustomer);
      toast({
        title: 'Cliente adicionado!',
        description: `${newCustomer.name} foi cadastrado com sucesso.`
      })
    } catch(e) {
      console.error("Error adding customer: ", e);
      toast({
        variant: 'destructive',
        title: 'Erro ao adicionar cliente',
        description: 'Não foi possível cadastrar o novo cliente.'
      })
    }
  };
  
  const handleAddNote = async (customerId: string, noteText: string) => {
    if (!selectedCustomer) return;

    const newNote: Note = {
      id: `NOTE-${Date.now()}`,
      date: new Date().toISOString(),
      text: noteText,
    };
    
    const customerDoc = doc(firestore, 'customers', customerId);
    const updatedNotes = [newNote, ...(selectedCustomer.notes || [])];

    try {
      await updateDoc(customerDoc, { notes: updatedNotes });
      setSelectedCustomer(prev => prev ? { ...prev, notes: updatedNotes } : null);
    } catch (e) {
      console.error("Error adding note: ", e);
      toast({
        variant: 'destructive',
        title: 'Erro ao adicionar nota',
        description: 'Não foi possível salvar a nova nota.'
      })
    }
  };
  
  const handleEditCustomer = (customer: Customer) => {
    // TODO: Implement edit functionality, e.g., open a dialog
    alert(`Editar cliente: ${customer.name}`);
  };

  const handleDeleteCustomer = async (customerId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente? Esta ação não pode ser desfeita.')) {
        try {
          await deleteDoc(doc(firestore, 'customers', customerId));
          toast({
            title: 'Cliente excluído!',
            description: 'O cliente foi removido do banco de dados.'
          })
        } catch (e) {
          console.error("Error deleting customer: ", e);
          toast({
            variant: 'destructive',
            title: 'Erro ao excluir',
            description: 'Não foi possível excluir o cliente.'
          })
        }
    }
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
            {loading && <p>Carregando clientes...</p>}
            {error && <p className="text-red-500">Erro ao carregar clientes: {error.message}</p>}
            {!loading && !error && view === 'list' ? (
              <CustomerTable 
                customers={filteredCustomers} 
                onViewDetails={handleViewDetails}
                onEdit={handleEditCustomer}
                onDelete={handleDeleteCustomer}
              />
            ) : null}
            {!loading && !error && view === 'kanban' ? (
              <CustomerKanban 
                customers={filteredCustomers} 
                onViewDetails={handleViewDetails} 
                onDrop={handleDrop}
                onEdit={handleEditCustomer}
                onDelete={handleDeleteCustomer}
              />
            ) : null}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

    