import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LifeBuoy, MessageSquare, BookOpen } from "lucide-react";

export default function SuportePage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline tracking-tight">
        Suporte
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Central de Ajuda</CardTitle>
          <CardDescription>Encontre respostas para suas dúvidas ou entre em contato conosco.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col items-center text-center gap-2 p-6 border rounded-lg">
            <BookOpen className="h-10 w-10 text-primary mb-2" />
            <h3 className="font-semibold">Base de Conhecimento</h3>
            <p className="text-sm text-muted-foreground">Artigos e tutoriais para ajudar você a usar o Simplit ERP.</p>
            <Button variant="outline" className="mt-4">Acessar Artigos</Button>
          </div>
          <div className="flex flex-col items-center text-center gap-2 p-6 border rounded-lg">
            <MessageSquare className="h-10 w-10 text-primary mb-2" />
            <h3 className="font-semibold">Abrir um Chamado</h3>
            <p className="text-sm text-muted-foreground">Nossa equipe de suporte está pronta para ajudar.</p>
            <Button variant="outline" className="mt-4">Iniciar Chat</Button>
          </div>
          <div className="flex flex-col items-center text-center gap-2 p-6 border rounded-lg">
            <LifeBuoy className="h-10 w-10 text-primary mb-2" />
            <h3 className="font-semibold">Suporte por Telefone</h3>
            <p className="text-sm text-muted-foreground">Ligue para nós em horário comercial para suporte imediato.</p>
            <Button variant="outline" className="mt-4">Ver Telefones</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
