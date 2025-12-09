"use client";

import type { PredictCashFlowOutput } from "@/app/dashboard/cash-flow/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { AlertCircle, Bot } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface PredictionResultProps {
  result?: PredictCashFlowOutput;
  error?: string;
}

export function PredictionResult({ result, error }: PredictionResultProps) {
    if (error) {
        return (
          <Card className="h-full">
            <CardHeader>
                <CardTitle>Erro na Previsão</CardTitle>
            </CardHeader>
            <CardContent>
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Erro</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </CardContent>
          </Card>
        );
      }
    
    if (!result) {
        return (
            <Card className="h-full flex flex-col items-center justify-center text-center">
            <CardHeader>
                <div className="mx-auto bg-secondary p-3 rounded-full">
                    <Bot className="h-8 w-8 text-muted-foreground" />
                </div>
                <CardTitle className="mt-4">Aguardando Análise</CardTitle>
                <CardDescription>
                Os resultados da previsão aparecerão aqui.
                </CardDescription>
            </CardHeader>
            </Card>
        );
    }

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);

  const chartData = result.predictedIncome.map((income, index) => ({
    month: `Mês ${index + 1}`,
    income,
    expense: result.predictedExpenses[index],
    gap: result.cashFlowGap[index],
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resultado da Previsão</CardTitle>
        <CardDescription>
          Previsão de receitas, despesas e saldo para os próximos meses.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
      <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <XAxis
              dataKey="month"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value: number) => `R$${value / 1000}k`}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--accent))' }}
              contentStyle={{ 
                background: 'hsl(var(--background))', 
                border: '1px solid hsl(var(--border))', 
                borderRadius: 'var(--radius)' 
              }}
              formatter={(value: number) => formatCurrency(value)}
            />
            <Bar dataKey="income" name="Receita" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" name="Despesa" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mês</TableHead>
              <TableHead className="text-right">Receitas Previstas</TableHead>
              <TableHead className="text-right">Despesas Previstas</TableHead>
              <TableHead className="text-right">Saldo Previsto</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {chartData.map((row) => (
              <TableRow key={row.month}>
                <TableCell className="font-medium">{row.month}</TableCell>
                <TableCell className="text-right text-green-600">{formatCurrency(row.income)}</TableCell>
                <TableCell className="text-right text-red-600">{formatCurrency(row.expense)}</TableCell>
                <TableCell className={`text-right font-semibold ${row.gap >= 0 ? 'text-foreground' : 'text-red-600'}`}>
                    {formatCurrency(row.gap)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
