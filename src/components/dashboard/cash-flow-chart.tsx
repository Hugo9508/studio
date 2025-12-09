"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const data = [
  { date: "01/01", income: 4000, expense: 2400 },
  { date: "02/01", income: 3000, expense: 1398 },
  { date: "03/01", income: 2000, expense: 9800 },
  { date: "04/01", income: 2780, expense: 3908 },
  { date: "05/01", income: 1890, expense: 4800 },
  { date: "06/01", income: 2390, expense: 3800 },
  { date: "07/01", income: 3490, expense: 4300 },
  { date: "08/01", income: 3250, expense: 2100 },
  { date: "09/01", income: 4100, expense: 1900 },
  { date: "10/01", income: 2900, expense: 3200 },
  { date: "11/01", income: 5200, expense: 4100 },
  { date: "12/01", income: 3600, expense: 2500 },
]

export function CashFlowChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fluxo de Caixa</CardTitle>
        <CardDescription>Receitas vs. Despesas nos últimos dias.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis
              dataKey="date"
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
            />
            <Bar dataKey="income" name="Receita" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" name="Despesa" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
