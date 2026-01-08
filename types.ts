import { LucideIcon } from 'lucide-react';

export interface FeatureProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ChapterPreviewProps {
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface BonusProps {
  title: string;
  description: string;
  value: string;
}

export interface PricingTierProps {
  popular?: boolean;
  title: string;
  price: string;
  features: string[];
  cta: string;
}