'use client';

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, ArrowRight, Send, Users, MessageSquare } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { initialCustomers } from '@/lib/mock-data/customers';
import type { Campaign } from '@/lib/types';

interface CampaignWizardProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (campaign: Omit<Campaign, 'id' | 'createdAt' | 'stats' | 'status'>) => void;
}

type WizardStep = 'audience' | 'compose' | 'review';

const WizardStepIndicator = ({ currentStep }: { currentStep: number }) => (
  <div className="flex w-full items-center justify-center gap-4 px-4 pb-4">
    <div className="flex items-center gap-2">
      <div className={`flex h-6 w-6 items-center justify-center rounded-full ${currentStep >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>{currentStep > 1 ? '✔' : '1'}</div>
      <span className="text-sm">Público</span>
    </div>
    <div className="flex-1 border-t-2 border-dashed"></div>
    <div className="flex items-center gap-2">
      <div className={`flex h-6 w-6 items-center justify-center rounded-full ${currentStep >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>{currentStep > 2 ? '✔' : '2'}</div>
      <span className="text-sm">Mensagem</span>
    </div>
    <div className="flex-1 border-t-2 border-dashed"></div>
    <div className="flex items-center gap-2">
      <div className={`flex h-6 w-6 items-center justify-center rounded-full ${currentStep >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>{currentStep > 3 ? '✔' : '3'}</div>
      <span className="text-sm">Revisão</span>
    </div>
  </div>
);

export function CampaignWizard({ isOpen, onOpenChange, onSave }: CampaignWizardProps) {
  const [step, setStep] = useState<WizardStep>('audience');
  const [campaignName, setCampaignName] = useState('');
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>([]);
  const [message, setMessage] = useState('Olá {{name}}! Temos uma novidade para você.');
  const [mediaUrl, setMediaUrl] = useState('');
  const [sendOption, setSendOption] = useState<'now' | 'schedule'>('now');
  const [scheduledAt, setScheduledAt] = useState('');
  
  const validCustomers = useMemo(() => initialCustomers.filter(c => c.phone), []);

  const selectedCustomers = useMemo(() => {
    return validCustomers.filter(c => selectedCustomerIds.includes(c.id));
  }, [selectedCustomerIds, validCustomers]);

  const handleReset = () => {
    setStep('audience');
    setCampaignName('');
    setSelectedCustomerIds([]);
    setMessage('Olá {{name}}! Temos uma novidade para você.');
    setMediaUrl('');
    setSendOption('now');
    setScheduledAt('');
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      handleReset();
    }
    onOpenChange(open);
  };
  
  const handleSelectAll = (checked: boolean | 'indeterminate') => {
    if (checked === true) {
      setSelectedCustomerIds(validCustomers.map(c => c.id));
    } else {
      setSelectedCustomerIds([]);
    }
  };

  const handleSaveCampaign = () => {
    // Formata a audiência para o payload do n8n
    const audience = selectedCustomers.map(c => ({
        phone: c.phone,
        vars: {
            name: c.name.split(' ')[0], // Envia apenas o primeiro nome
            // Adicione outras variáveis aqui se necessário
        }
    }));

    const newCampaign: Omit<Campaign, 'id' | 'createdAt' | 'stats' | 'status'> = {
      name: campaignName,
      audience: audience,
      content: {
        template: message,
        mediaUrl: mediaUrl || undefined,
      },
      scheduledAt: sendOption === 'schedule' ? scheduledAt : undefined,
    };
    onSave(newCampaign);
    handleClose(false);
  };
  
  const renderStep = () => {
    switch (step) {
      case 'audience':
        return (
          <>
            <DialogHeader className="text-left">
              <DialogTitle>Passo 1: Defina o Público</DialogTitle>
              <DialogDescription>Selecione os clientes que receberão esta campanha.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="campaignName">Nome da Campanha</Label>
                <Input id="campaignName" placeholder="Ex: Campanha de Verão" value={campaignName} onChange={e => setCampaignName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Clientes</Label>
                <div className="rounded-md border">
                  <div className="p-2 flex items-center border-b">
                    <Checkbox
                      id="select-all"
                      checked={selectedCustomerIds.length > 0 && selectedCustomerIds.length === validCustomers.length ? true : selectedCustomerIds.length > 0 ? 'indeterminate' : false}
                      onCheckedChange={handleSelectAll}
                    />
                    <Label htmlFor="select-all" className="ml-2 text-sm font-medium">
                      {selectedCustomerIds.length} de {validCustomers.length} selecionados
                    </Label>
                  </div>
                  <ScrollArea className="h-60">
                    <div className="p-2 space-y-2">
                      {validCustomers.map(customer => (
                        <div key={customer.id} className="flex items-center gap-2 rounded-md p-2 hover:bg-muted/50">
                          <Checkbox
                            id={`customer-${customer.id}`}
                            checked={selectedCustomerIds.includes(customer.id)}
                            onCheckedChange={checked => {
                              setSelectedCustomerIds(prev =>
                                checked ? [...prev, customer.id] : prev.filter(id => id !== customer.id)
                              );
                            }}
                          />
                          <div className="grid gap-0.5">
                            <Label htmlFor={`customer-${customer.id}`} className="font-normal">{customer.name}</Label>
                            <span className="text-xs text-muted-foreground">{customer.phone} - {customer.email}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => setStep('compose')} disabled={selectedCustomerIds.length === 0 || !campaignName}>
                Próximo <ArrowRight className="ml-2" />
              </Button>
            </DialogFooter>
          </>
        );
      case 'compose':
        return (
          <>
            <DialogHeader className="text-left">
              <DialogTitle>Passo 2: Crie a Mensagem</DialogTitle>
              <DialogDescription>Escreva a mensagem e adicione variáveis para personalização.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-6 py-4">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="message">Mensagem</Label>
                        <Textarea id="message" value={message} onChange={e => setMessage(e.target.value)} rows={8} />
                    </div>
                    <div>
                        <p className="text-sm font-medium mb-2">Variáveis disponíveis</p>
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline" size="sm" onClick={() => setMessage(m => m + '{{name}}')}>&#123;&#123;name&#125;&#125;</Button>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="mediaUrl">URL da Mídia (Opcional)</Label>
                        <Input id="mediaUrl" value={mediaUrl} onChange={(e) => setMediaUrl(e.target.value)} placeholder="https://servidor.com/imagem.jpg" />
                         <p className="text-xs text-muted-foreground">Anexe uma imagem, áudio ou PDF a partir de uma URL pública.</p>
                    </div>
                </div>
                {/* Preview */}
                <div className="rounded-lg bg-muted p-4 space-y-4">
                    <p className="text-sm font-semibold">Preview (WhatsApp)</p>
                    <div className="bg-white rounded-lg p-3 text-sm shadow-sm max-w-sm ml-auto text-black">
                        {mediaUrl && <img src={mediaUrl} alt="Preview da mídia" className="rounded-md mb-2" />}
                        {message.replace('{{name}}', selectedCustomers[0]?.name.split(' ')[0] || 'Cliente')}
                    </div>
                </div>
            </div>
            <DialogFooter className="justify-between">
              <Button variant="outline" onClick={() => setStep('audience')}>
                <ArrowLeft className="mr-2" /> Anterior
              </Button>
              <Button onClick={() => setStep('review')}>
                Próximo <ArrowRight className="ml-2" />
              </Button>
            </DialogFooter>
          </>
        );
      case 'review':
        return (
          <>
            <DialogHeader className="text-left">
              <DialogTitle>Passo 3: Revisão e Disparo</DialogTitle>
              <DialogDescription>Confira os detalhes e dispare ou agende sua campanha.</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
                <div className="p-4 border rounded-lg space-y-2">
                    <h4 className="font-semibold flex items-center gap-2"><Users className="text-primary"/> Público</h4>
                    <p className="text-sm">Sua mensagem será enviada para <span className="font-bold">{selectedCustomers.length}</span> contatos.</p>
                </div>
                 <div className="p-4 border rounded-lg space-y-2">
                    <h4 className="font-semibold flex items-center gap-2"><MessageSquare className="text-primary"/> Mensagem</h4>
                    <p className="text-sm bg-muted p-3 rounded-md">{message}</p>
                    {mediaUrl && <p className="text-sm">Mídia anexada: <a href={mediaUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">{mediaUrl}</a></p>}
                </div>
                 <div className="p-4 border rounded-lg space-y-4">
                    <h4 className="font-semibold flex items-center gap-2"><Send className="text-primary"/> Opções de Envio</h4>
                    <div className="flex items-center gap-4">
                         <Button variant={sendOption === 'now' ? 'default' : 'outline'} onClick={() => setSendOption('now')}>Enviar Agora</Button>
                         <Button variant={sendOption === 'schedule' ? 'default' : 'outline'} onClick={() => setSendOption('schedule')}>Agendar</Button>
                    </div>
                    {sendOption === 'schedule' && (
                        <div className="space-y-2">
                            <Label htmlFor="schedule">Data e Hora do Agendamento</Label>
                            <Input id="schedule" type="datetime-local" value={scheduledAt} onChange={e => setScheduledAt(e.target.value)} />
                        </div>
                    )}
                </div>
            </div>
            <DialogFooter className="justify-between">
              <Button variant="outline" onClick={() => setStep('compose')}>
                <ArrowLeft className="mr-2" /> Anterior
              </Button>
              <Button onClick={handleSaveCampaign} disabled={sendOption === 'schedule' && !scheduledAt}>
                {sendOption === 'now' ? 'Disparar Campanha' : 'Salvar Agendamento'} <Send className="ml-2" />
              </Button>
            </DialogFooter>
          </>
        );
    }
  };
  
  const stepNumber = step === 'audience' ? 1 : step === 'compose' ? 2 : 3;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl">
        <WizardStepIndicator currentStep={stepNumber} />
        {renderStep()}
      </DialogContent>
    </Dialog>
  );
}
