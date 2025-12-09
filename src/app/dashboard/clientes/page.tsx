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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { Banknote, ShoppingCart, Calendar } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { AddCustomerDialog } from '@/components/dashboard/clientes/add-customer-dialog';
import { Textarea } from '@/components/ui/textarea';

// --- DATA STRUCTURES & MOCK DATA ---

type BillingStatus = 'Em dia' | 'Atrasado' | 'Pendente';
type RelationshipStatus =
  | 'Novo Lead'
  | 'Cliente Ativo'
  | 'Cliente Inativo'
  | 'Negociação';

export interface Note {
  id: string;
  date: string;
  text: string;
}
  
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  document: string; // CNPJ/CPF
  avatarUrl?: string;
  totalSpent: number;
  lastPurchase: string; // ISO Date
  billingStatus: BillingStatus;
  relationshipStatus: RelationshipStatus;
  notes: Note[];
}

const initialCustomers: Customer[] = [
  {
    id: 'CUST-001',
    name: 'Tech Solutions Ltda.',
    email: 'contato@techsolutions.com',
    phone: '5547999990001',
    document: '01.234.567/0001-89',
    avatarUrl: 'https://i.pravatar.cc/150?u=cust001',
    totalSpent: 12500.0,
    lastPurchase: '2024-07-15T10:00:00Z',
    billingStatus: 'Em dia',
    relationshipStatus: 'Cliente Ativo',
    notes: [
      { id: 'N1', date: '2024-07-10T10:00:00Z', text: 'Contato inicial, demonstrou interesse no produto X.' },
      { id: 'N2', date: '2024-07-12T15:30:00Z', text: 'Enviada proposta comercial.' },
    ]
  },
  {
    id: 'CUST-002',
    name: 'Café Saboroso',
    email: 'cafe@saboroso.com',
    phone: '5547999990002',
    document: '98.765.432/0001-10',
    avatarUrl: 'https://i.pravatar.cc/150?u=cust002',
    totalSpent: 890.5,
    lastPurchase: '2024-05-20T14:30:00Z',
    billingStatus: 'Em dia',
    relationshipStatus: 'Cliente Inativo',
    notes: [],
  },
  {
    id: 'CUST-003',
    name: 'Mariana Silva',
    email: 'mariana.silva@example.com',
    phone: '5547999990003',
    document: '123.456.789-00',
    totalSpent: 0,
    lastPurchase: '',
    billingStatus: 'Pendente',
    relationshipStatus: 'Novo Lead',
    notes: [{ id: 'N3', date: '2024-07-28T11:00:00Z', text: 'Entrou em contato via formulário do site.' }],
  },
  {
    id: 'CUST-004',
    name: 'Construtora BuildRight',
    email: 'financeiro@buildright.com',
    phone: '5547999990004',
    document: '11.222.333/0001-44',
    avatarUrl: 'https://i.pravatar.cc/150?u=cust004',
    totalSpent: 45000.0,
    lastPurchase: '2024-06-30T11:00:00Z',
    billingStatus: 'Atrasado',
    relationshipStatus: 'Negociação',
    notes: [],
  },
  {
    id: 'CUST-005',
    name: 'Design Moderno Interiores',
    email: 'projetos@designmoderno.com',
    phone: '5547999990005',
    document: '44.555.666/0001-77',
    avatarUrl: 'https://i.pravatar.cc/150?u=cust005',
    totalSpent: 23450.8,
    lastPurchase: '2024-07-25T09:15:00Z',
    billingStatus: 'Em dia',
    relationshipStatus: 'Cliente Ativo',
    notes: [],
  },
];

const kanbanColumns: RelationshipStatus[] = [
  'Novo Lead',
  'Negociação',
  'Cliente Ativo',
  'Cliente Inativo',
];

// --- HELPER FUNCTIONS & COMPONENTS ---

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

const formatDate = (dateString: string) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('pt-BR');
};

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


const Customer360Modal = ({
  customer,
  isOpen,
  onOpenChange,
  onAddNote,
}: {
  customer: Customer | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAddNote: (customerId: string, noteText: string) => void;
}) => {
    const [newNote, setNewNote] = useState('');

    if (!customer) return null;

    const handleAddNote = () => {
        if (newNote.trim()) {
            onAddNote(customer.id, newNote);
            setNewNote('');
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl p-0">
                <DialogHeader className="p-6 pb-2">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={customer.avatarUrl} />
                            <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <DialogTitle className="text-2xl mb-1">{customer.name}</DialogTitle>
                            <p className="text-muted-foreground">{customer.document} | {customer.email}</p>
                        </div>
                    </div>
                </DialogHeader>
                <div className="p-6 pt-2 grid grid-cols-3 gap-4">
                    <KpiCard title="Total Gasto" value={formatCurrency(customer.totalSpent)} icon={Banknote} />
                    <KpiCard title="Total de Compras" value="12" icon={ShoppingCart} />
                    <KpiCard title="Última Compra" value={formatDate(customer.lastPurchase)} icon={Calendar} />
                </div>
                <Separator />
                <div className="p-6">
                <Tabs defaultValue="atividades">
                    <TabsList>
                        <TabsTrigger value="transacoes">Transações</TabsTrigger>
                        <TabsTrigger value="notas">Notas Fiscais</TabsTrigger>
                        <TabsTrigger value="atividades">Atividades</TabsTrigger>
                        <TabsTrigger value="editar">Editar Cadastro</TabsTrigger>
                    </TabsList>
                    <TabsContent value="transacoes" className="mt-4">
                        <p className="text-muted-foreground">Histórico de vendas e pagamentos aparecerá aqui.</p>
                    </TabsContent>
                    <TabsContent value="notas" className="mt-4">
                        <p className="text-muted-foreground">Lista de NF-es emitidas para este cliente.</p>
                    </TabsContent>
                    <TabsContent value="atividades" className="mt-4">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Textarea 
                                    placeholder="Adicionar uma nova nota sobre a interação..."
                                    value={newNote}
                                    onChange={(e) => setNewNote(e.target.value)}
                                />
                                <Button onClick={handleAddNote} size="sm">Salvar Nota</Button>
                            </div>
                            <Separator />
                            <div className="space-y-3 max-h-60 overflow-y-auto pr-4">
                                {customer.notes.length > 0 ? (
                                    customer.notes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(note => (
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
                    <TabsContent value="editar" className="mt-4">
                        <p className="text-muted-foreground">Formulário de edição rápida dos dados do cliente.</p>
                    </TabsContent>
                </Tabs>
                </div>
            </DialogContent>
        </Dialog>
    )
}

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

    