'use client';

import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  CircleDollarSign,
  FileText,
  Warehouse,
  Plug,
  LifeBuoy,
  Triangle,
  LogOut,
  ChevronRight,
  BotMessageSquare,
  Megaphone,
  Users,
  Truck,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import Link from 'next/link';
import { useSidebar } from '@/components/ui/sidebar';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/financeiro', icon: CircleDollarSign, label: 'Financeiro' },
  { href: '/dashboard/fiscal', icon: FileText, label: 'Fiscal' },
  { href: '/dashboard/estoque', icon: Warehouse, label: 'Estoque' },
  { href: '/dashboard/campanhas', icon: Megaphone, label: 'Campanhas' },
  { href: '/dashboard/clientes', icon: Users, label: 'Clientes' },
  { href: '/dashboard/fornecedores', icon: Truck, label: 'Fornecedores' },
  { href: '/dashboard/integracoes', icon: Plug, label: 'Integrações' },
  {
    href: '/dashboard/cash-flow',
    icon: BotMessageSquare,
    label: 'Previsão de Caixa',
  },
  { href: '/dashboard/suporte', icon: LifeBuoy, label: 'Suporte' },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { open } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Triangle className="size-6 text-primary" />
          <span className="text-lg font-headline font-semibold">Simplit ERP</span>
        </div>
        <SidebarTrigger className="hidden md:flex" />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  as="a"
                  isActive={
                    pathname.startsWith(item.href) &&
                    (item.href !== '/dashboard' || pathname === '/dashboard')
                  }
                  icon={<item.icon />}
                  tooltip={item.label}
                >
                  {item.label}
                  {open &&
                    pathname.startsWith(item.href) &&
                    (item.href !== '/dashboard' ||
                      pathname === '/dashboard') && (
                      <ChevronRight className="ml-auto h-4 w-4" />
                    )}
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-3">
          <Avatar className="size-8">
            <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden whitespace-nowrap">
            <span className="text-sm font-medium">Usuário</span>
            <span className="text-xs text-muted-foreground">
              usuario@email.com
            </span>
          </div>
          <LogOut className="ml-auto size-5 shrink-0 cursor-pointer text-muted-foreground hover:text-foreground" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
