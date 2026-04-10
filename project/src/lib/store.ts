
"use client";

import { DamageClassificationAnalysisOutput } from '@/ai/flows/damage-classification-analysis-flow';

export type AssessmentRecord = DamageClassificationAnalysisOutput & {
  id: string;
  timestamp: string;
  imageUrl: string;
  fileName: string;
  logisticsStatus: 'Pending' | 'Diproses' | 'Terkirim';
  reportedBy: string;
};

export type Aspiration = {
  id: string;
  name: string;
  location: string;
  message: string;
  timestamp: string;
};

const ASSESSMENT_KEY = 'radar_assessments_v2';
const ASPIRATION_KEY = 'radar_aspirations_v2';

export const getAssessments = (): AssessmentRecord[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(ASSESSMENT_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveAssessment = (assessment: AssessmentRecord) => {
  if (typeof window === 'undefined') return;
  const current = getAssessments();
  const updated = [assessment, ...current];
  localStorage.setItem(ASSESSMENT_KEY, JSON.stringify(updated));
};

export const getAspirations = (): Aspiration[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(ASPIRATION_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveAspiration = (aspiration: Aspiration) => {
  if (typeof window === 'undefined') return;
  const current = getAspirations();
  const updated = [aspiration, ...current];
  localStorage.setItem(ASPIRATION_KEY, JSON.stringify(updated));
};

export const updateLogisticsStatus = (id: string, status: AssessmentRecord['logisticsStatus']) => {
  if (typeof window === 'undefined') return;
  const current = getAssessments();
  const updated = current.map(a => a.id === id ? { ...a, logisticsStatus: status } : a);
  localStorage.setItem(ASSESSMENT_KEY, JSON.stringify(updated));
};
