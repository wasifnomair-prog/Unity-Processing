import { LucideIcon } from 'lucide-react';

export interface Stat {
  id: string;
  value: string;
  label: string;
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  Icon: LucideIcon;
}

export interface ProductSpec {
  id: string;
  text: string;
}

export interface Product {
  id: string;
  category: string;
  title: string;
  description: string;
  materials: string;
  rangeTags: string[];
  specs: ProductSpec[];
  imageUrl: string;
}

export type TabId = 'bed-linen' | 'kitchen-linen' | 'towels' | 'dyeing-processing' | 'cutting';

export interface Tab {
  id: TabId;
  label: string;
}