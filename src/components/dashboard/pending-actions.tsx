import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, FileWarning, Truck } from "lucide-react";

const actions = [
  {
    icon: AlertTriangle,
    title: "5 Contas a Pagar Vencendo Hoje",
    description: "Evite multas e juros.",
    cta: "Ver Contas",
  },
  {
    icon: FileWarning,
    title: "NF-e Pendente de Transmissão",
    description: "Cliente 'Empresa Exemplo' aguardando.",
    cta: "Transmitir",
  },
  {
    icon: Truck,
    title: "Falha na Sincronização - Marketplace X",
    description: "Pedido #12345 não foi sincronizado.",
    cta: "Verificar",
  },
];

export function PendingActions() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Ações Pendentes</CardTitle>
        <CardDescription>Tarefas críticas que requerem sua atenção imediata.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {actions.map((action, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-2 rounded-lg">
                <action.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{action.title}</p>
                <p className="text-sm text-muted-foreground">{action.description}</p>
              </div>
              <Button variant="outline" size="sm">{action.cta}</Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
