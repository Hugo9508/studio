import type { Timestamp } from 'firebase/firestore';

export type BillingStatus = 'Em dia' | 'Atrasado' | 'Pendente';
export type RelationshipStatus =
  | 'Novo Lead'
  | 'Cliente Ativo'
  | 'Cliente Inativo'
  | 'Negociação';

export interface Note {
  id: string;
  date: string;
  text: string;
}
  
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  document: string; // CNPJ/CPF
  avatarUrl?: string;
  totalSpent: number;
  lastPurchase: string; // ISO Date
  billingStatus: BillingStatus;
  relationshipStatus: RelationshipStatus;
  notes: Note[];
  createdAt?: Timestamp;
}

export const initialCustomers: Customer[] = [
  {
    id: 'CUST-001',
    name: 'Tech Solutions Ltda.',
    email: 'contato@techsolutions.com',
    phone: '47997067124',
    document: '01.234.567/0001-89',
    avatarUrl: 'https://i.pravatar.cc/150?u=cust001',
    totalSpent: 12500.0,
    lastPurchase: '2024-07-15T10:00:00Z',
    billingStatus: 'Em dia',
    relationshipStatus: 'Cliente Ativo',
    notes: [
      { id: 'N1', date: '2024-07-10T10:00:00Z', text: 'Contato inicial, demonstrou interesse no produto X.' },
      { id: 'N2', date: '2024-07-12T15:30:00Z', text: 'Enviada proposta comercial.' },
    ]
  },
  {
    id: 'CUST-002',
    name: 'Café Saboroso',
    email: 'cafe@saboroso.com',
    phone: '47997067124',
    document: '98.765.432/0001-10',
    avatarUrl: 'https://i.pravatar.cc/150?u=cust002',
    totalSpent: 890.5,
    lastPurchase: '2024-05-20T14:30:00Z',
    billingStatus: 'Em dia',
    relationshipStatus: 'Cliente Inativo',
    notes: [],
  },
  {
    id: 'CUST-003',
    name: 'Mariana Silva',
    email: 'mariana.silva@example.com',
    phone: '47997067124',
    document: '123.456.789-00',
    totalSpent: 0,
    lastPurchase: '',
    billingStatus: 'Pendente',
    relationshipStatus: 'Novo Lead',
    notes: [{ id: 'N3', date: '2024-07-28T11:00:00Z', text: 'Entrou em contato via formulário do site.' }],
  },
  {
    id: 'CUST-004',
    name: 'Construtora BuildRight',
    email: 'financeiro@buildright.com',
    phone: '47997067124',
    document: '11.222.333/0001-44',
    avatarUrl: 'https://i.pravatar.cc/150?u=cust004',
    totalSpent: 45000.0,
    lastPurchase: '2024-06-30T11:00:00Z',
    billingStatus: 'Atrasado',
    relationshipStatus: 'Negociação',
    notes: [],
  },
  {
    id: 'CUST-005',
    name: 'Design Moderno Interiores',
    email: 'projetos@designmoderno.com',
    phone: '47997067124',
    document: '44.555.666/0001-77',
    avatarUrl: 'https://i.pravatar.cc/150?u=cust005',
    totalSpent: 23450.8,
    lastPurchase: '2024-07-25T09:15:00Z',
    billingStatus: 'Em dia',
    relationshipStatus: 'Cliente Ativo',
    notes: [],
  },
];
