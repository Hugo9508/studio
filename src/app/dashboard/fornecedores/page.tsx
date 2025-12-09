import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function FornecedoresPage() {
  return (
    <div className="flex flex-col gap-8">
       <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Fornecedores
        </h1>
        <Button>
            <PlusCircle className="mr-2" />
            Novo Fornecedor
        </Button>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Módulo de Fornecedores</CardTitle>
          <CardDescription>Gerencie seus parceiros e fornecedores de produtos e serviços.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Esta página será dedicada ao seu cadastro de fornecedores. Em breve, você poderá adicionar, editar e consultar informações sobre seus fornecedores, facilitando a gestão de compras e relacionamento.</p>
        </CardContent>
      </Card>
    </div>
  );
}
