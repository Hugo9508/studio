'use client';

import { useState } from 'react';
import {
  FilePlus,
  MoreHorizontal,
  Package,
  Search,
  DollarSign,
  Archive,
  Pencil,
  Trash2,
  PlusCircle,
  MinusCircle,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { cn } from '@/lib/utils';

const initialProducts = [
  {
    id: 'PROD-001',
    name: 'Produto Exemplo A',
    status: 'Em Estoque',
    price: 99.99,
    quantity: 150,
  },
  {
    id: 'PROD-002',
    name: 'Produto Exemplo B',
    status: 'Baixo Estoque',
    price: 49.9,
    quantity: 8,
  },
  {
    id: 'PROD-003',
    name: 'Produto Exemplo C',
    status: 'Em Estoque',
    price: 199.5,
    quantity: 200,
  },
  {
    id: 'PROD-004',
    name: 'Produto Exemplo D',
    status: 'Sem Estoque',
    price: 25.0,
    quantity: 0,
  },
  {
    id: 'PROD-005',
    name: 'Serviço de Instalação',
    status: 'N/A',
    price: 350.0,
    quantity: -1, // Using -1 for non-stockable items
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

const StatusBadge = ({ status, quantity }: { status: string; quantity: number }) => {
  let currentStatus = status;
  if (quantity > 10) {
    currentStatus = 'Em Estoque';
  } else if (quantity > 0 && quantity <= 10) {
    currentStatus = 'Baixo Estoque';
  } else if (quantity === 0) {
    currentStatus = 'Sem Estoque';
  }

  const variants: { [key: string]: string } = {
    'Em Estoque': 'bg-green-100 text-green-800 border-green-200',
    'Baixo Estoque': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Sem Estoque': 'bg-red-100 text-red-800 border-red-200',
    'N/A': 'bg-gray-100 text-gray-800 border-gray-200',
  };
  return <Badge className={cn('text-xs', variants[currentStatus])}>{currentStatus}</Badge>;
};

export default function EstoquePage() {
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('Todos');

  const handleQuantityChange = (productId: string, amount: number) => {
    setProducts(currentProducts =>
      currentProducts.map(p =>
        p.id === productId
          ? { ...p, quantity: Math.max(0, p.quantity + amount) }
          : p
      )
    );
  };

  const filteredProducts = products.filter(product => {
      const currentStatus = product.quantity > 10 ? 'Em Estoque' : product.quantity > 0 ? 'Baixo Estoque' : product.quantity === 0 ? 'Sem Estoque' : 'N/A';
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filter === 'Todos' || currentStatus === filter;
      return matchesSearch && matchesFilter;
  });

  const totalValue = products.reduce((acc, p) => p.quantity > 0 ? acc + p.price * p.quantity : acc, 0);
  const totalItems = products.reduce((acc, p) => p.quantity > 0 ? acc + p.quantity : acc, 0);
  const lowStockItems = products.filter(p => p.quantity > 0 && p.quantity <= 10).length;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Controle de Estoque
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline">Importar/Exportar</Button>
          <Button>
            <FilePlus className="mr-2" />
            Adicionar Produto
          </Button>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <KpiCard
          title="Valor Total em Estoque"
          value={formatCurrency(totalValue)}
          icon={DollarSign}
        />
        <KpiCard
          title="Itens em Estoque"
          value={totalItems.toLocaleString('pt-BR')}
          icon={Package}
        />
        <KpiCard
          title="Itens com Baixo Estoque"
          value={lowStockItems.toString()}
          icon={Archive}
          changeColor={lowStockItems > 0 ? "text-yellow-600" : ""}
        />
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Produtos</CardTitle>
          <CardDescription>
            Gerencie seus produtos, serviços e inventário.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome ou SKU..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
                <Button variant={filter === 'Todos' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('Todos')}>Todos</Button>
                <Button variant={filter === 'Em Estoque' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('Em Estoque')}>Em Estoque</Button>
                <Button variant={filter === 'Baixo Estoque' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('Baixo Estoque')}>Baixo Estoque</Button>
                <Button variant={filter === 'Sem Estoque' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('Sem Estoque')}>Sem Estoque</Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Produto</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-center">Quantidade</TableHead>
                  <TableHead className="text-right">Preço Unitário</TableHead>
                  <TableHead className="text-right">Valor em Estoque</TableHead>
                  <TableHead>
                    <span className="sr-only">Ações</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.id}</TableCell>
                      <TableCell>{product.name}</TableCell>
                      <TableCell>
                        <StatusBadge status={product.status} quantity={product.quantity} />
                      </TableCell>
                      <TableCell className="text-center">
                        {product.quantity >= 0 ? (
                           <div className="flex items-center justify-center gap-2">
                             <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleQuantityChange(product.id, -1)} disabled={product.quantity === 0}>
                               <MinusCircle className="h-4 w-4" />
                             </Button>
                             <span className="min-w-[3ch] text-center font-medium">{product.quantity.toLocaleString('pt-BR')}</span>
                             <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleQuantityChange(product.id, 1)}>
                               <PlusCircle className="h-4 w-4" />
                             </Button>
                           </div>
                         ) : 'N/A'}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(product.price)}
                      </TableCell>
                      <TableCell className="text-right">
                        {product.quantity > 0 ? formatCurrency(product.price * product.quantity) : 'N/A'}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Toggle menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Ações</DropdownMenuLabel>
                            <DropdownMenuItem><Pencil className="mr-2 h-4 w-4" />Editar</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4" />Excluir</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                    <TableRow>
                        <TableCell colSpan={7} className="text-center h-24">
                            Nenhum produto encontrado.
                        </TableCell>
                    </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
