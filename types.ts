import React from 'react';

export enum BountyType {
  CASH = 'CASH',
  EXCHANGE = 'EXCHANGE',
  NONE = 'NONE'
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  isCurrentUser: boolean;
}

export interface Bounty {
  id: string;
  userId: string;
  user: User;
  referenceImage: string; // Base64 or URL
  location: string;
  date: string;
  description: string;
  aiDescription?: string;
  rewardType: BountyType;
  rewardValue?: string; // e.g. "¥50" or "Photo Exchange"
  status: 'OPEN' | 'FULFILLED' | 'EXPIRED';
  createdAt: number;
}

export interface Submission {
  id: string;
  bountyId: string;
  submitterId: string;
  submitter: User;
  imageUrl: string;
  matchScore: number; // 0-100 from Gemini
  matchReasoning: string;
  timestamp: number;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
}