'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Bot, Send } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { initialCustomers } from '@/lib/mock-data/customers';
import type { Campaign, CampaignStatus } from '@/app/dashboard/campanhas/page';
import { cn } from '@/lib/utils';

interface CampaignWizardProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (campaign: Omit<Campaign, 'id' | 'sentCount' | 'readCount' | 'createdAt'>) => void;
}

// --- Wizard Steps Components ---

const Step1 = ({ onNext, audienceCount, setAudienceCount }: { onNext: () => void, audienceCount: number, setAudienceCount: (count: number) => void }) => {
    const validCustomers = initialCustomers.filter(c => c.phone);
    const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);

    useEffect(() => {
        setSelectedCustomers(validCustomers.map(c => c.id));
        setAudienceCount(validCustomers.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const toggleCustomer = (customerId: string) => {
        const newSelection = selectedCustomers.includes(customerId)
            ? selectedCustomers.filter(id => id !== customerId)
            : [...selectedCustomers, customerId];
        
        setSelectedCustomers(newSelection);
        setAudienceCount(newSelection.length);
    }
    
    const toggleAll = () => {
        const newSelection = selectedCustomers.length === validCustomers.length ? [] : validCustomers.map(c => c.id);
        setSelectedCustomers(newSelection);
        setAudienceCount(newSelection.length);
    }

    return (
        <div className="space-y-6">
            <div className='space-y-2'>
                <Label>Segmentação de Público</Label>
                <p className='text-sm text-muted-foreground'>Selecione os clientes que receberão esta campanha. Apenas clientes com telefone cadastrado são exibidos.</p>
            </div>
            <div className='border rounded-lg p-4 space-y-4'>
                <div className='flex items-center justify-between'>
                    <Label>Clientes</Label>
                    <Button variant="link" onClick={toggleAll} className="p-0 h-auto">
                        {selectedCustomers.length === validCustomers.length ? 'Desmarcar todos' : 'Marcar todos'}
                    </Button>
                </div>
                <ScrollArea className='h-48'>
                    <div className='space-y-2 pr-4'>
                    {validCustomers.map(customer => (
                        <div key={customer.id} className='flex items-center gap-3 p-2 rounded-md hover:bg-muted/50'>
                             <Checkbox 
                                id={`cust-${customer.id}`}
                                checked={selectedCustomers.includes(customer.id)}
                                onCheckedChange={() => toggleCustomer(customer.id)}
                             />
                             <label htmlFor={`cust-${customer.id}`} className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer'>
                                {customer.name}
                             </label>
                        </div>
                    ))}
                    </div>
                </ScrollArea>
            </div>
            <Card className={cn("text-center transition-opacity", audienceCount > 0 ? 'opacity-100' : 'opacity-50')}>
                <CardContent className='p-4'>
                    <p className='font-bold text-2xl'>{audienceCount.toLocaleString('pt-BR')}</p>
                    <p className='text-sm text-muted-foreground'>contatos selecionados</p>
                </CardContent>
            </Card>
            <DialogFooter>
                <Button onClick={onNext} disabled={audienceCount === 0}>
                    Próximo <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </DialogFooter>
        </div>
    )
};

const Step2 = ({ onNext, onPrev, message, setMessage }: { onNext: () => void, onPrev: () => void, message: string, setMessage: (msg: string) => void }) => {
    
    const insertVariable = (variable: string) => {
        setMessage(prev => `${prev} {{${variable}}}`);
    }

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div className="space-y-4">
                <div>
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea 
                        id="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className='min-h-[200px]'
                        placeholder='Digite sua mensagem...'
                    />
                </div>
                <div>
                    <Label>Variáveis Dinâmicas</Label>
                    <div className='flex flex-wrap gap-2 mt-2'>
                       <Button size='sm' variant='outline' onClick={() => insertVariable('name')}>{{'{{name}}'}}</Button>
                       <Button size='sm' variant='outline' onClick={() => insertVariable('document')}>{{'{{document}}'}}</Button>
                       <Button size='sm' variant='outline' onClick={() => insertVariable('email')}>{{'{{email}}'}}</Button>
                    </div>
                </div>
                 <div>
                    <Label htmlFor="media">Anexo de Mídia (Opcional)</Label>
                    <Input id="media" type="file" />
                </div>
            </div>
            <div className='space-y-2 hidden md:block'>
                <Label>Preview (WhatsApp)</Label>
                <div className='bg-muted/50 p-4 rounded-lg h-full flex items-end'>
                    <div className='bg-white text-black p-2.5 rounded-lg rounded-bl-none shadow-sm w-fit max-w-full'>
                       <p className='text-sm whitespace-pre-wrap'>{message.replace('{{name}}', 'Cliente Exemplo')}</p>
                       <p className='text-xs text-right text-gray-400 mt-1'>10:30</p>
                    </div>
                </div>
            </div>
             <DialogFooter className='col-span-1 md:col-span-2 flex justify-between'>
                <Button variant="outline" onClick={onPrev}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Anterior
                </Button>
                <Button onClick={onNext} disabled={!message}>
                    Próximo <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </DialogFooter>
        </div>
    )
};

const Step3 = ({ onPrev, onSave, audienceCount, name, setName }: { onPrev: () => void, onSave: (campaign: Omit<Campaign, 'id' | 'sentCount' | 'readCount' | 'createdAt'>) => void, audienceCount: number, name: string, setName: (name: string) => void }) => {
    const [schedule, setSchedule] = useState<'now' | 'later'>('now');

    const handleSave = () => {
        const campaignData = {
            name,
            status: schedule === 'now' ? 'Processing' as CampaignStatus : 'Scheduled' as CampaignStatus,
            totalContacts: audienceCount,
        };
        onSave(campaignData);
    }
    
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="name">Nome da Campanha</Label>
                <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Ex: Promoção de Inverno"/>
                <p className='text-xs text-muted-foreground'>Este nome é apenas para seu controle interno.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <Card 
                    className={cn('cursor-pointer', schedule === 'now' && 'border-primary ring-2 ring-primary')}
                    onClick={() => setSchedule('now')}
                >
                    <CardContent className='p-4 text-center'>
                        <Send className='mx-auto mb-2 h-6 w-6'/>
                        <p className='font-semibold'>Enviar Agora</p>
                    </CardContent>
                </Card>
                <Card 
                    className={cn('cursor-pointer', schedule === 'later' && 'border-primary ring-2 ring-primary')}
                    onClick={() => setSchedule('later')}
                >
                    <CardContent className='p-4 text-center'>
                        <Bot className='mx-auto mb-2 h-6 w-6'/>
                        <p className='font-semibold'>Agendar</p>
                    </CardContent>
                </Card>
            </div>
            {schedule === 'later' && (
                 <div className='space-y-2'>
                    <Label>Data do Agendamento</Label>
                    <Input type='datetime-local' />
                 </div>
            )}
             <DialogFooter className='pt-4'>
                <Button variant="outline" onClick={onPrev}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Anterior
                </Button>
                <Button onClick={handleSave} disabled={!name}>
                    {schedule === 'now' ? 'Disparar Campanha' : 'Agendar Campanha'}
                </Button>
            </DialogFooter>
        </div>
    )
};

// --- Main Wizard Component ---

export function CampaignWizard({ isOpen, onOpenChange, onSave }: CampaignWizardProps) {
  const [step, setStep] = useState(1);
  const [audienceCount, setAudienceCount] = useState(0);
  const [campaignName, setCampaignName] = useState('Promoção de Inverno');
  const [message, setMessage] = useState('Olá {{name}}! Temos uma oferta especial para você.');

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => setStep((s) => Math.min(s + 1, totalSteps));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
        // Reset state on close
        setStep(1);
        setAudienceCount(0);
        setCampaignName('Promoção de Inverno');
        setMessage('Olá {{name}}! Temos uma oferta especial para você.');
    }
    onOpenChange(open);
  }

  const titles = [
      "Passo 1: Defina o Público",
      "Passo 2: Crie a Mensagem",
      "Passo 3: Revise e Envie"
  ];
  const descriptions = [
      "Selecione para quem esta campanha será enviada.",
      "Escreva a mensagem e adicione mídias, se necessário.",
      "Defina um nome e escolha quando a campanha será disparada."
  ]

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{titles[step - 1]}</DialogTitle>
          <DialogDescription>{descriptions[step - 1]}</DialogDescription>
        </DialogHeader>

        <Progress value={progress} className="w-full h-2 my-4" />

        <div className="py-4">
          {step === 1 && <Step1 onNext={handleNext} audienceCount={audienceCount} setAudienceCount={setAudienceCount} />}
          {step === 2 && <Step2 onNext={handleNext} onPrev={handlePrev} message={message} setMessage={setMessage} />}
          {step === 3 && <Step3 onPrev={handlePrev} onSave={onSave} audienceCount={audienceCount} name={campaignName} setName={setCampaignName} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}
