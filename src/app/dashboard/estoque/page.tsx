import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EstoquePage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline tracking-tight">
        Estoque
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Módulo em Construção</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Esta página será dedicada ao controle de estoque, incluindo entradas, saídas e inventário.</p>
        </CardContent>
      </Card>
    </div>
  );
}
