'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from './ui/sidebar';
import { Triangle } from 'lucide-react';

const pathToTitle: { [key: string]: string } = {
  '/dashboard': 'Dashboard',
  '/dashboard/clientes': 'Clientes',
  '/dashboard/fornecedores': 'Fornecedores',
  '/dashboard/campanhas': 'Campanhas',
  '/dashboard/financeiro': 'Financeiro',
  '/dashboard/fiscal': 'Fiscal',
  '/dashboard/estoque': 'Estoque',
  '/dashboard/integracoes': 'Integrações',
  '/dashboard/cash-flow': 'Previsão de Caixa',
  '/dashboard/suporte': 'Suporte',
};

export function AppHeader() {
  const pathname = usePathname();
  const title = pathToTitle[pathname] || 'Simplit ERP';

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <SidebarTrigger className="md:flex hidden" />
      <div className="flex items-center gap-2 md:hidden">
        <SidebarTrigger>
          <Triangle className="size-6 text-primary" />
        </SidebarTrigger>
        <span className="text-lg font-headline font-semibold">Simplit ERP</span>
      </div>
    </header>
  );
}
