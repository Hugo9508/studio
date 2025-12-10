import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import type { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <div className="min-h-screen">
          <main className="p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </SidebarInset>
    </>
  );
}
