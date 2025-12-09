import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Upload } from "lucide-react";

export default function ClientesPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Clientes
        </h1>
        <div className="flex items-center gap-2">
            <Button variant="outline">
                <Upload className="mr-2" />
                Importar
            </Button>
            <Button>
                <PlusCircle className="mr-2" />
                Novo Cliente
            </Button>
        </div>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Módulo de Clientes</CardTitle>
          <CardDescription>Centralize e gerencie as informações dos seus clientes.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Esta página será dedicada ao seu cadastro de clientes. Em breve, você poderá adicionar, editar, buscar e segmentar seus clientes para ações de marketing e vendas.</p>
        </CardContent>
      </Card>
    </div>
  );
}
