import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function CampanhasPage() {
  return (
    <div className="flex flex-col gap-8">
       <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Campanhas
        </h1>
        <Button>
            <PlusCircle className="mr-2" />
            Nova Campanha
        </Button>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Módulo de Campanhas</CardTitle>
          <CardDescription>Gerencie suas campanhas de marketing e comunicação via Evolution API.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Esta página será dedicada ao gerenciamento de campanhas. Em breve, você poderá criar, disparar e acompanhar os resultados das suas campanhas diretamente daqui.</p>
        </CardContent>
      </Card>
    </div>
  );
}
