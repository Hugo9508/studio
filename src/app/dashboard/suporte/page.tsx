'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LifeBuoy, MessageSquare, BookOpen, Database } from 'lucide-react';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase/auth/use-user';

export default function SuportePage() {
  const firestore = useFirestore();
  const [user] = useUser();
  const { toast } = useToast();

  const handleTestDatabaseWrite = async () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Usuário não autenticado',
        description:
          'Você precisa estar conectado para testar o banco de dados.',
      });
      return;
    }

    try {
      const testCollectionRef = collection(firestore, 'test_writes');
      await addDoc(testCollectionRef, {
        userId: user.uid,
        timestamp: serverTimestamp(),
        message: 'Teste de escrita bem-sucedido!',
      });
      toast({
        title: 'Conexão com o banco de dados bem-sucedida!',
        description: 'Um documento de teste foi escrito no Firestore.',
      });
    } catch (error: any) {
      console.error('Erro ao escrever no Firestore:', error);
      toast({
        variant: 'destructive',
        title: 'Falha na conexão com o banco de dados',
        description:
          'Verifique as regras de segurança do Firestore ou o console para mais detalhes.',
      });
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline tracking-tight">
        Suporte
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Central de Ajuda</CardTitle>
          <CardDescription>
            Encontre respostas para suas dúvidas ou entre em contato conosco.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col items-center gap-2 rounded-lg border p-6 text-center">
            <BookOpen className="mb-2 h-10 w-10 text-primary" />
            <h3 className="font-semibold">Base de Conhecimento</h3>
            <p className="text-sm text-muted-foreground">
              Artigos e tutoriais para ajudar você a usar o Simplit ERP.
            </p>
            <Button variant="outline" className="mt-4">
              Acessar Artigos
            </Button>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-lg border p-6 text-center">
            <MessageSquare className="mb-2 h-10 w-10 text-primary" />
            <h3 className="font-semibold">Abrir um Chamado</h3>
            <p className="text-sm text-muted-foreground">
              Nossa equipe de suporte está pronta para ajudar.
            </p>
            <Button variant="outline" className="mt-4">
              Iniciar Chat
            </Button>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-lg border p-6 text-center">
            <LifeBuoy className="mb-2 h-10 w-10 text-primary" />
            <h3 className="font-semibold">Suporte por Telefone</h3>
            <p className="text-sm text-muted-foreground">
              Ligue para nós em horário comercial para suporte imediato.
            </p>
            <Button variant="outline" className="mt-4">
              Ver Telefones
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Diagnóstico do Sistema</CardTitle>
          <CardDescription>
            Use as ferramentas abaixo para verificar a saúde do sistema.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 rounded-lg border p-4">
            <Database className="h-6 w-6 text-primary" />
            <div className="flex-1">
              <h3 className="font-semibold">Conexão com o Banco de Dados</h3>
              <p className="text-sm text-muted-foreground">
                Clique para realizar uma operação de escrita de teste no
                Firestore.
              </p>
            </div>
            <Button onClick={handleTestDatabaseWrite}>
              Testar Escrita no BD
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
