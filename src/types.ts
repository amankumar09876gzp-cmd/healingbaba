/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Treatment {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  quote: string;
  intro: string;
  details: string;
  benefits: string[];
  recoveryExpectation: string;
  image: string;
}

export type ConditionCategory = 'spine_joint' | 'lifestyle';

export interface Condition {
  id: string;
  name: string;
  category: ConditionCategory;
  subtitle: string;
  description: string;
  rootCauses: string[];
  healingBabaApproach: string[];
  recoveryOutlook: string;
}

export interface RecoveryStory {
  id: string;
  name: string;
  age: number;
  city: string;
  condition: string;
  storyText: string;
  beforeState: string;
  afterState: string;
  duration: string;
  quote: string;
  avatarColor: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[]; // multi-paragraph full article
  readTime: string;
  category: string;
  date: string;
  author: string;
  image: string;
  featuredQuote?: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  age: number;
  treatmentType: string;
  slotDate: string;
  slotTime: string;
  comments?: string;
  dateCreated: string;
  status: 'Pending' | 'Confirmed';
}
