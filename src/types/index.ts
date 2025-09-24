export interface Store {
  id: string;
  name: string;
  brand: 'jumbo' | 'santa-isabel' | 'spid';
  type: 'hipermercado' | 'supermercado' | 'express';
}

export interface Collaborator {
  id: string;
  type: 'interno' | 'externo';
}

export interface Section {
  id: string;
  name: string;
  locations: Location[];
  categories: Category[];
}

export interface Location {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  tasks: Task[];
}

export interface Task {
  id: string;
  name: string;
  description?: string;
}

export interface TaskRecord {
  id: string;
  collaboratorType: 'interno' | 'externo';
  storeBrand: string;
  storeType: string;
  storeName: string;
  section: string;
  location: string;
  category: string;
  task: string;
  startTime: string;
  endTime?: string;
  duration?: number;
  comments?: string;
  createdAt: string;
}

export interface TaskStatistics {
  totalTasks: number;
  averageDuration: number;
  topTasks: Array<{ task: string; count: number; avgDuration: number }>;
  sectionDistribution: Array<{ section: string; count: number; totalTime: number }>;
}