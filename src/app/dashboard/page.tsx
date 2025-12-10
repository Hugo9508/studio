import { CashFlowChart } from "@/components/dashboard/cash-flow-chart";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { PendingActions } from "@/components/dashboard/pending-actions";
import {
  Banknote,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Dashboard
        </h1>
      </header>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <KpiCard
          title="Receita do Mês"
          value="R$ 45.231,89"
          change="+20.1% vs mês passado"
          icon={TrendingUp}
          changeColor="text-green-600"
        />
        <KpiCard
          title="Despesas do Mês"
          value="R$ 28.784,12"
          change="+5.2% vs mês passado"
          icon={TrendingDown}
          changeColor="text-red-600"
        />
        <KpiCard
          title="Lucro do Mês"
          value="R$ 16.447,77"
          change="+42.3% vs mês passado"
          icon={Banknote}
          changeColor="text-green-600"
        />
      </section>
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <CashFlowChart />
        </div>
        <div className="lg:col-span-2">
          <PendingActions />
        </div>
      </section>
    </div>
  );
}
