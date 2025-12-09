'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Bot, ChevronDown, Send } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Campaign, CampaignStatus } from '@/app/dashboard/campanhas/page';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';


interface CampaignWizardProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (campaign: Omit<Campaign, 'id' | 'sentCount' | 'readCount' | 'createdAt'>) => void;
}

const tags = ['Clientes VIP', 'Devedores', 'Compraram em 2024', 'Jaraguá do Sul', 'Guaramirim'];

// --- Wizard Steps Components ---

const Step1 = ({ onNext }: { onNext: () => void }) => {
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const audienceCount = selectedTags.length > 0 ? selectedTags.reduce((acc, tag) => acc + (tag.length * 20), 342) : 0;

    const toggleTag = (tag: string) => {
        setSelectedTags(prev => 
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    }

    return (
        <div className="space-y-6">
            <div className='space-y-2'>
                <Label>Segmentação de Público</Label>
                <p className='text-sm text-muted-foreground'>Selecione tags e filtros para definir quem receberá a campanha. O sistema calculará o total de contatos em tempo real.</p>
            </div>
            <div className='border rounded-lg p-4 space-y-4'>
                <Label>Tags</Label>
                <div className='flex flex-wrap gap-2'>
                    {tags.map(tag => (
                        <Badge 
                            key={tag} 
                            variant={selectedTags.includes(tag) ? 'default' : 'outline'}
                            onClick={() => toggleTag(tag)}
                            className='cursor-pointer'
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>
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

const Step2 = ({ onNext, onPrev }: { onNext: () => void, onPrev: () => void }) => {
    const [message, setMessage] = useState('Olá {{name}}! Temos uma oferta especial para você.');
    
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
                       <Button size='sm' variant='outline' onClick={() => insertVariable('name')}>{{name}}</Button>
                       <Button size='sm' variant='outline' onClick={() => insertVariable('empresa')}>{{empresa}}</Button>
                       <Button size='sm' variant='outline' onClick={() => insertVariable('ultimo_pedido')}>{{ultimo_pedido}}</Button>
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

const Step3 = ({ onPrev, onSave }: { onPrev: () => void, onSave: (campaign: Omit<Campaign, 'id' | 'sentCount' | 'readCount' | 'createdAt'>) => void }) => {
    const [name, setName] = useState('Promoção de Inverno');
    const [schedule, setSchedule] = useState<'now' | 'later'>('now');

    const handleSave = () => {
        const campaignData = {
            name,
            status: schedule === 'now' ? 'Processing' as CampaignStatus : 'Scheduled' as CampaignStatus,
            totalContacts: 342, // Mocked value from step 1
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
  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => setStep((s) => Math.min(s + 1, totalSteps));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
        setStep(1);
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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{titles[step - 1]}</DialogTitle>
          <DialogDescription>{descriptions[step - 1]}</DialogDescription>
        </DialogHeader>

        <Progress value={progress} className="w-full h-2 my-4" />

        <div className="py-4">
          {step === 1 && <Step1 onNext={handleNext} />}
          {step === 2 && <Step2 onNext={handleNext} onPrev={handlePrev} />}
          {step === 3 && <Step3 onPrev={handlePrev} onSave={onSave} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}
