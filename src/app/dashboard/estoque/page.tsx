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
  Settings,
  AlertTriangle,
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
import { AddProductDialog } from '@/components/dashboard/estoque/add-product-dialog';
import { EditQuantityDialog } from '@/components/dashboard/estoque/edit-quantity-dialog';
import { ConfigureThresholdDialog } from '@/components/dashboard/estoque/configure-threshold-dialog';
import { LowStockDialog } from '@/components/dashboard/estoque/low-stock-dialog';

export interface Product {
    id: string;
    name: string;
    price: number;
    quantity: number;
    lowStockThreshold: number;
}

const initialProducts: Product[] = [
  {
    id: 'PROD-001',
    name: 'Produto Exemplo A',
    price: 99.99,
    quantity: 150,
    lowStockThreshold: 10,
  },
  {
    id: 'PROD-002',
    name: 'Produto Exemplo B',
    price: 49.9,
    quantity: 8,
    lowStockThreshold: 10,
  },
  {
    id: 'PROD-003',
    name: 'Produto Exemplo C',
    price: 199.5,
    quantity: 200,
    lowStockThreshold: 20,
  },
  {
    id: 'PROD-004',
    name: 'Produto Exemplo D',
    price: 25.0,
    quantity: 0,
    lowStockThreshold: 5,
  },
  {
    id: 'PROD-005',
    name: 'Serviço de Instalação',
    price: 350.0,
    quantity: -1, // Using -1 for non-stockable items
    lowStockThreshold: 0,
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

const getStatus = (product: Product) => {
    if (product.quantity < 0) return 'N/A';
    if (product.quantity === 0) return 'Sem Estoque';
    if (product.quantity <= product.lowStockThreshold) return 'Baixo Estoque';
    return 'Em Estoque';
}

const StatusBadge = ({ product }: { product: Product }) => {
  const status = getStatus(product);

  const variants: { [key: string]: string } = {
    'Em Estoque': 'bg-green-100 text-green-800 border-green-200',
    'Baixo Estoque': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Sem Estoque': 'bg-red-100 text-red-800 border-red-200',
    'N/A': 'bg-gray-100 text-gray-800 border-gray-200',
  };
  return <Badge className={cn('text-xs whitespace-nowrap', variants[status])}>{status}</Badge>;
};

export default function EstoquePage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('Todos');

  // Dialog states
  const [isAddOpen, setAddOpen] = useState(false);
  const [isLowStockOpen, setLowStockOpen] = useState(false);
  const [editingQuantityProduct, setEditingQuantityProduct] = useState<Product | null>(null);
  const [configuringThresholdProduct, setConfiguringThresholdProduct] = useState<Product | null>(null);


  const handleAddProduct = (newProductData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
        ...newProductData,
        id: `PROD-${String(products.length + 1).padStart(3, '0')}`,
    };
    setProducts(current => [...current, newProduct]);
  };

  const handleSetQuantity = (productId: string, newQuantity: number) => {
    setProducts(currentProducts =>
        currentProducts.map(p =>
          p.id === productId
            ? { ...p, quantity: Math.max(0, newQuantity) }
            : p
        )
      );
  }

  const handleQuantityChange = (productId: string, amount: number) => {
    setProducts(currentProducts =>
      currentProducts.map(p =>
        p.id === productId
          ? { ...p, quantity: Math.max(0, p.quantity + amount) }
          : p
      )
    );
  };

  const handleSetThreshold = (productId: string, newThreshold: number) => {
    setProducts(currentProducts =>
        currentProducts.map(p =>
          p.id === productId
            ? { ...p, lowStockThreshold: newThreshold }
            : p
        )
      );
  }

  const filteredProducts = products.filter(product => {
      const currentStatus = getStatus(product);
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filter === 'Todos' || currentStatus === filter;
      return matchesSearch && matchesFilter;
  });

  const totalValue = products.reduce((acc, p) => p.quantity > 0 ? acc + p.price * p.quantity : acc, 0);
  const totalItems = products.reduce((acc, p) => p.quantity > 0 ? acc + p.quantity : acc, 0);
  const lowStockItems = products.filter(p => getStatus(p) === 'Baixo Estoque');

  return (
    <>
        <AddProductDialog
            isOpen={isAddOpen}
            onOpenChange={setAddOpen}
            onAddProduct={handleAddProduct}
        />
        <EditQuantityDialog
            product={editingQuantityProduct}
            onOpenChange={() => setEditingQuantityProduct(null)}
            onSave={handleSetQuantity}
        />
        <ConfigureThresholdDialog
            product={configuringThresholdProduct}
            onOpenChange={() => setConfiguringThresholdProduct(null)}
            onSave={handleSetThreshold}
        />
        <LowStockDialog
            isOpen={isLowStockOpen}
            onOpenChange={setLowStockOpen}
            products={lowStockItems}
        />
        <div className="flex flex-col gap-8">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h1 className="text-3xl font-bold font-headline tracking-tight">
            Controle de Estoque
            </h1>
            <div className="flex items-center gap-2">
            <Button variant="outline">Importar</Button>
            <Button onClick={() => setAddOpen(true)}>
                <FilePlus className="mr-2" />
                Adicionar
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
            value={lowStockItems.length.toString()}
            icon={Archive}
            changeColor={lowStockItems.length > 0 ? "text-yellow-600" : ""}
            onClick={lowStockItems.length > 0 ? () => setLowStockOpen(true) : undefined}
            className={lowStockItems.length > 0 ? "cursor-pointer hover:border-primary/50" : ""}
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
                <div className="flex items-center gap-2 overflow-x-auto pb-2 self-start sm:self-center">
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
                    <TableHead className="w-[140px]">SKU</TableHead>
                    <TableHead>Produto</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-center hidden sm:table-cell">Quantidade</TableHead>
                    <TableHead className="text-right hidden md:table-cell">Preço Unit.</TableHead>
                    <TableHead className="text-right hidden lg:table-cell">Valor em Estoque</TableHead>
                    <TableHead>
                        <span className="sr-only">Ações</span>
                    </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                        <TableRow key={product.id}>
                        <TableCell className="font-medium">
                           <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-muted-foreground hover:text-foreground -ml-2"
                                onClick={() => setConfiguringThresholdProduct(product)}
                            >
                                <Settings className="h-4 w-4" />
                            </Button>
                             <span>{product.id}</span>
                           </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span>{product.name}</span>
                            <span className="sm:hidden text-xs text-muted-foreground">
                              {product.quantity >= 0 ? `${product.quantity.toLocaleString('pt-BR')} un.` : 'N/A'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                            <StatusBadge product={product} />
                        </TableCell>
                        <TableCell className="text-center hidden sm:table-cell">
                            {product.quantity >= 0 ? (
                            <div className="flex items-center justify-center gap-2">
                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleQuantityChange(product.id, -1)} disabled={product.quantity === 0}>
                                <MinusCircle className="h-4 w-4" />
                                </Button>
                                <button className="min-w-[3ch] text-center font-medium px-2 py-1 rounded-md hover:bg-muted transition-shadow hover:shadow-md" onClick={() => setEditingQuantityProduct(product)}>
                                    {product.quantity.toLocaleString('pt-BR')}
                                </button>
                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleQuantityChange(product.id, 1)}>
                                <PlusCircle className="h-4 w-4" />
                                </Button>
                            </div>
                            ) : (
                                <span className='text-muted-foreground'>N/A</span>
                            )}
                        </TableCell>
                        <TableCell className="text-right hidden md:table-cell">
                            {formatCurrency(product.price)}
                        </TableCell>
                        <TableCell className="text-right hidden lg:table-cell">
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
    </>
  );
}
