'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Loader2 } from 'lucide-react';
import { predictCashFlowAction } from './actions';
import type { PredictCashFlowOutput } from './actions';
import { PredictionResult } from '@/components/dashboard/prediction-result';

const formSchema = z.object({
  pastIncome: z.string().min(1, 'Informe os dados de receitas passadas.'),
  pastExpenses: z.string().min(1, 'Informe os dados de despesas passadas.'),
  predictionHorizon: z.coerce.number().min(1, 'O horizonte deve ser de no mínimo 1 mês.').max(24, 'O horizonte não pode exceder 24 meses.'),
});

type FormValues = z.infer<typeof formSchema>;

interface InitialState {
  data?: PredictCashFlowOutput;
  error?: string;
}

const initialState: InitialState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analisando...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" />
          Prever Fluxo de Caixa
        </>
      )}
    </Button>
  );
}

export default function CashFlowPredictionPage() {
  const [state, formAction] = useFormState(
    predictCashFlowAction,
    initialState
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pastIncome: '5000, 5200, 5500, 5300, 5800, 6000',
      pastExpenses: '3000, 3200, 3100, 3500, 3400, 3800',
      predictionHorizon: 6,
    },
  });

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline tracking-tight">
        Previsão de Fluxo de Caixa com IA
      </h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Analisar Dados</CardTitle>
              <CardDescription>
                Forneça os dados históricos e o período desejado para a
                previsão.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form action={formAction} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="pastIncome"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Receitas Passadas</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Ex: 5000, 5200, 5500"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Valores mensais separados por vírgula.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="pastExpenses"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Despesas Passadas</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Ex: 3000, 3200, 3100"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Valores mensais separados por vírgula.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="predictionHorizon"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Horizonte de Previsão (meses)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Ex: 6" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <SubmitButton />
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
            <PredictionResult result={state.data} error={state.error} />
        </div>
      </div>
    </div>
  );
}
