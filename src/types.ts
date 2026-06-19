/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface InterventionLog {
  id: string;
  date: string;
  title: string;
  description: string;
  tags: string[];
  type: "all" | "manual" | "automated" | "inspection" | "other";
}

export interface Sensor {
  id: string;
  name: string;
  location: string;
  metricLabel: string;
  metricValue: string;
  rawValue: number;
  status: "Live" | "Low" | "Offline";
  battery: number;
  signal: 1 | 2 | 3 | 4;
  type: "temp" | "moisture" | "wind" | "other";
}

export interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  timeAgo: string;
  timestamp: string; // ISO string
  acknowledged: boolean;
  sensorId?: string;
}

export interface HarvestLog {
  id: string;
  date: string;
  zone: string;
  variety: string;
  yieldTons: number;
  gradeAPercent: number;
  status: "Completed" | "In Progress";
}

export interface UpcomingTask {
  id: string;
  title: string;
  scheduledTime: string;
  icon: string;
  code: string;
}

export interface Plot {
  id: string;
  name: string;
  variety: string;
  healthStatus: "Healthy" | "Warning" | "Critical";
  plantingDate: string;
  soilMoisture: number;
  ambientTemp: number;
  nitrogenLevel: "Optimal" | "Low" | "Decline";
  codeName: string;
}

export interface FieldImage {
  id: string;
  url: string;
  title: string;
  date: string;
}

export interface TemplateCard {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  htmlContent: string;
  imageUrl?: string;
  accent: "indigo" | "pink" | "emerald" | "orange";
  heightClass?: string;
}

export interface LayoutTemplate {
  id: string; // e.g. 'bento-grid' | 'split-explorer' | 'tabbed-dock' | 'console-cmd'
  name: string;
  description: string;
  icon: string;
  gridColsClass: string;
  cards: TemplateCard[];
}

export interface CustomizedScreen {
  id: string;
  title: string;
  category: string;
  templateId: string; // references LayoutTemplate.id
  cards: TemplateCard[];
  lastModified: string;
}

