"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import type { Webhook } from '@/components/dashboard/integracoes/n8n-dialog';

interface N8nContextType {
  webhooks: Webhook[];
  setWebhooks: (webhooks: Webhook[]) => void;
  campaignWebhookUrl: string;
  setCampaignWebhookUrl: (url: string) => void;
}

const N8nContext = createContext<N8nContextType | undefined>(undefined);

export const N8nProvider = ({ children }: { children: ReactNode }) => {
  const [webhooks, setWebhooks] = useState<Webhook[]>([]);
  const [campaignWebhookUrl, setCampaignWebhookUrl] = useState('');

  return (
    <N8nContext.Provider value={{ webhooks, setWebhooks, campaignWebhookUrl, setCampaignWebhookUrl }}>
      {children}
    </N8nContext.Provider>
  );
};

export const useN8n = () => {
  const context = useContext(N8nContext);
  if (context === undefined) {
    throw new Error('useN8n must be used within a N8nProvider');
  }
  return context;
};
