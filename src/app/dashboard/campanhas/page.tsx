'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlusCircle } from 'lucide-react';
import { CampaignWizard } from '@/components/dashboard/campanhas/campaign-wizard';
import { CampaignStatusBadge, type CampaignStatus } from '@/components/dashboard/campanhas/campaign-status-badge';


export interface Campaign {
    id: string;
    name: string;
    status: CampaignStatus;
    totalContacts: number;
    sentCount: number;
    readCount: number;
    createdAt: string;
}

const initialCampaigns: Campaign[] = [
    { id: 'CAMP-001', name: 'Promoção de Inverno 2024', status: 'Completed', totalContacts: 350, sentCount: 348, readCount: 212, createdAt: '2024-07-15T10:00:00Z' },
    { id: 'CAMP-002', name: 'Lançamento Produto Y', status: 'Processing', totalContacts: 1200, sentCount: 540, readCount: 150, createdAt: '2024-07-28T14:30:00Z' },
    { id: 'CAMP-003', name: 'Aviso de Manutenção', status: 'Scheduled', totalContacts: 850, sentCount: 0, readCount: 0, createdAt: '2024-07-29T11:00:00Z'},
    { id: 'CAMP-004', name: 'Campanha de Teste com Erro', status: 'Failed', totalContacts: 10, sentCount: 0, readCount: 0, createdAt: '2024-07-29T12:00:00Z'},
];


const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
};


export default function CampanhasPage() {
  const [isWizardOpen, setWizardOpen] = useState(false);
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);

  const handleAddCampaign = (newCampaignData: Omit<Campaign, 'id' | 'sentCount' | 'readCount' | 'createdAt'>) => {
    const newCampaign: Campaign = {
        ...newCampaignData,
        id: `CAMP-${String(campaigns.length + 1).padStart(3, '0')}`,
        sentCount: newCampaignData.status === 'Processing' ? Math.floor(Math.random() * newCampaignData.totalContacts) : 0,
        readCount: 0,
        createdAt: new Date().toISOString(),
    }
    setCampaigns(prev => [newCampaign, ...prev]);
    setWizardOpen(false);
  }

  return (
    <>
    <CampaignWizard 
        isOpen={isWizardOpen}
        onOpenChange={setWizardOpen}
        onSave={handleAddCampaign}
    />
    <div className="flex flex-col gap-8">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Campanhas
        </h1>
        <Button onClick={() => setWizardOpen(true)}>
          <PlusCircle className="mr-2" />
          Nova Campanha
        </Button>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Dashboard de Campanhas</CardTitle>
          <CardDescription>
            Crie e acompanhe suas campanhas de marketing via WhatsApp.
          </CardDescription>
        </CardHeader>
        <CardContent>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nome da Campanha</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className='text-center'>Progresso</TableHead>
                    <TableHead className='text-center'>Estatísticas</TableHead>
                    <TableHead className='text-right'>Data</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {campaigns.map((campaign) => (
                    <TableRow key={campaign.id} className='cursor-pointer hover:bg-muted/50'>
                        <TableCell className='font-medium'>{campaign.name}</TableCell>
                        <TableCell><CampaignStatusBadge status={campaign.status} /></TableCell>
                        <TableCell className='text-center'>
                           {campaign.status === 'Processing' ? (
                             <div className='flex items-center gap-2 justify-center'>
                                <progress 
                                    value={campaign.sentCount} 
                                    max={campaign.totalContacts} 
                                    className='w-24 h-2 rounded-full [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary'
                                />
                                <span className='text-xs text-muted-foreground'>{Math.round((campaign.sentCount / campaign.totalContacts) * 100)}%</span>
                             </div>
                           ) : (
                            <span className='text-xs text-muted-foreground'>N/A</span>
                           )}
                        </TableCell>
                        <TableCell className='text-center text-sm text-muted-foreground'>
                            {campaign.sentCount} Enviados / {campaign.readCount} Lidos
                        </TableCell>
                        <TableCell className='text-right text-sm text-muted-foreground'>{formatDate(campaign.createdAt)}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
        </CardContent>
      </Card>
    </div>
    </>
  );
}
