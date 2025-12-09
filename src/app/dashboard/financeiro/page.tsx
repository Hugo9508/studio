import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FinanceiroPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline tracking-tight">
        Financeiro
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Módulo em Construção</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Esta página será dedicada à gestão financeira, incluindo contas a pagar, a receber e conciliação bancária.</p>
        </CardContent>
      </Card>
    </div>
  );
}
