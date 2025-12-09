"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, ArrowRight, FileCheck } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Step1 = ({ nextStep }: { nextStep: () => void }) => (
  <>
    <CardHeader>
      <CardTitle>Passo 1: Dados do Cliente</CardTitle>
      <CardDescription>Informe os dados do destinatário da nota fiscal.</CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nome / Razão Social</Label>
        <Input id="name" placeholder="Empresa Exemplo LTDA" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="cnpj">CNPJ / CPF</Label>
        <Input id="cnpj" placeholder="00.000.000/0001-00" />
      </div>
    </CardContent>
    <CardFooter className="justify-end">
      <Button onClick={nextStep}>
        Próximo <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </CardFooter>
  </>
);

const Step2 = ({ nextStep, prevStep }: { nextStep: () => void; prevStep: () => void }) => (
  <>
    <CardHeader>
      <CardTitle>Passo 2: Produtos e Valores</CardTitle>
      <CardDescription>Adicione os produtos e serviços da nota fiscal.</CardDescription>
    </CardHeader>
    <CardContent>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Produto</TableHead>
            <TableHead>Qtd.</TableHead>
            <TableHead>Vlr. Unit.</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Produto A</TableCell>
            <TableCell>2</TableCell>
            <TableCell>R$ 50,00</TableCell>
            <TableCell className="text-right">R$ 100,00</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Serviço B</TableCell>
            <TableCell>1</TableCell>
            <TableCell>R$ 350,00</TableCell>
            <TableCell className="text-right">R$ 350,00</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </CardContent>
    <CardFooter className="justify-between">
      <Button variant="outline" onClick={prevStep}>
        <ArrowLeft className="mr-2 h-4 w-4" /> Anterior
      </Button>
      <Button onClick={nextStep}>
        Próximo <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </CardFooter>
  </>
);

const Step3 = ({ prevStep }: { prevStep: () => void }) => (
  <>
    <CardHeader>
      <CardTitle>Passo 3: Revisão e Emissão</CardTitle>
      <CardDescription>Confira todos os dados antes de emitir a nota fiscal.</CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <p><strong>Destinatário:</strong> Empresa Exemplo LTDA (00.000.000/0001-00)</p>
      <p><strong>Total dos Produtos:</strong> R$ 450,00</p>
      <p><strong>Impostos (aprox.):</strong> R$ 54,00</p>
      <p className="font-bold"><strong>Valor Total da NF-e:</strong> R$ 504,00</p>
    </CardContent>
    <CardFooter className="justify-between">
      <Button variant="outline" onClick={prevStep}>
        <ArrowLeft className="mr-2 h-4 w-4" /> Anterior
      </Button>
      <Button>
        Emitir NF-e <FileCheck className="ml-2 h-4 w-4" />
      </Button>
    </CardFooter>
  </>
);

export default function FiscalPage() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));
  
  const progressValue = (step / totalSteps) * 100;

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline tracking-tight">Emissão de NF-e</h1>
      <Card className="w-full max-w-3xl mx-auto">
        <Progress value={progressValue} className="w-full h-2 rounded-t-lg rounded-b-none" />
        {step === 1 && <Step1 nextStep={nextStep} />}
        {step === 2 && <Step2 nextStep={nextStep} prevStep={prevStep} />}
        {step === 3 && <Step3 prevStep={prevStep} />}
      </Card>
    </div>
  );
}
