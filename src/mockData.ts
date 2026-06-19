/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Plot, Sensor, Alert, InterventionLog, HarvestLog, UpcomingTask, FieldImage } from "./types";

export const initialPlots: Plot[] = [
  {
    id: "plot-1",
    name: "North Sector - Honeycrisp",
    variety: "Honeycrisp",
    healthStatus: "Healthy",
    plantingDate: "Mar 2021",
    soilMoisture: 42,
    ambientTemp: 24,
    nitrogenLevel: "Optimal",
    codeName: "North-Alpha 4"
  },
  {
    id: "plot-2",
    name: "South Sector - Fuji",
    variety: "Fuji",
    healthStatus: "Warning",
    plantingDate: "Oct 2021",
    soilMoisture: 25,
    ambientTemp: 26,
    nitrogenLevel: "Low",
    codeName: "South-Beta 2"
  },
  {
    id: "plot-3",
    name: "East Sector - Gala",
    variety: "Gala",
    healthStatus: "Healthy",
    plantingDate: "Mar 2020",
    soilMoisture: 49,
    ambientTemp: 23,
    nitrogenLevel: "Optimal",
    codeName: "East-Delta 9"
  },
  {
    id: "plot-4",
    name: "West Sector - Granny Smith",
    variety: "Granny Smith",
    healthStatus: "Critical",
    plantingDate: "Nov 2021",
    soilMoisture: 18,
    ambientTemp: 28,
    nitrogenLevel: "Decline",
    codeName: "West-Gamma 1"
  }
];

export const initialSensors: Sensor[] = [
  {
    id: "TEMP-N01",
    name: "TEMP-N01",
    location: "North Orchard Row 4",
    metricLabel: "Temperature",
    metricValue: "4.2°C",
    rawValue: 4.2,
    status: "Live",
    battery: 85,
    signal: 4,
    type: "temp"
  },
  {
    id: "HYDR-E12",
    name: "HYDR-E12",
    location: "East Field Perimeter",
    metricLabel: "Moisture",
    metricValue: "28% VWC",
    rawValue: 28,
    status: "Low",
    battery: 12,
    signal: 2,
    type: "moisture"
  },
  {
    id: "WIND-W03",
    name: "WIND-W03",
    location: "Western Boundary",
    metricLabel: "Wind Speed",
    metricValue: "12 km/h",
    rawValue: 12,
    status: "Live",
    battery: 94,
    signal: 4,
    type: "wind"
  },
  {
    id: "HYDR-N02",
    name: "HYDR-N02",
    location: "North Orchard Row 12",
    metricLabel: "Moisture",
    metricValue: "43% VWC",
    rawValue: 43,
    status: "Live",
    battery: 78,
    signal: 3,
    type: "moisture"
  },
  {
    id: "TEMP-S03",
    name: "TEMP-S03",
    location: "South Block Segment B",
    metricLabel: "Temperature",
    metricValue: "24.1°C",
    rawValue: 24.1,
    status: "Live",
    battery: 82,
    signal: 4,
    type: "temp"
  },
  {
    id: "HYDR-W01",
    name: "HYDR-W01",
    location: "Western Gate Zone B",
    metricLabel: "Moisture",
    metricValue: "18% VWC",
    rawValue: 18,
    status: "Offline",
    battery: 0,
    signal: 1,
    type: "moisture"
  }
];

export const initialAlerts: Alert[] = [
  {
    id: "alert-1",
    type: "critical",
    title: "Leak Detected",
    description: "Plot S-02 Irrigation Line B has dynamic flow pressure loss.",
    timeAgo: "12m ago",
    timestamp: new Date(Date.now() - 12 * 60000).toISOString(),
    acknowledged: false,
    sensorId: "HYDR-E12"
  },
  {
    id: "alert-2",
    type: "warning",
    title: "Pest Risk Alert",
    description: "High Rosy Apple Aphid activity warning near North Boundary.",
    timeAgo: "2h ago",
    timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
    acknowledged: false
  },
  {
    id: "alert-3",
    type: "info",
    title: "Sensor Restored",
    description: "Plot E-09 Moisture Sensor #4 signal restored and logging.",
    timeAgo: "5h ago",
    timestamp: new Date(Date.now() - 300 * 60000).toISOString(),
    acknowledged: false,
    sensorId: "HYDR-N02"
  }
];

export const initialInterventionLogs: InterventionLog[] = [
  {
    id: "int-1",
    date: "June 28, 2024",
    title: "Targeted Pruning",
    description: "Manual canopy thinning completed for improved light penetration in Row 4-12.",
    tags: ["Manual", "Maintenance"],
    type: "manual"
  },
  {
    id: "int-2",
    date: "June 15, 2024",
    title: "Automated Fertilizing",
    description: "NPK complex injection via smart irrigation system. Dosage: 1.2kg/Ha.",
    tags: ["Automated", "Nutrition"],
    type: "automated"
  },
  {
    id: "int-3",
    date: "May 22, 2024",
    title: "Pest Inspection",
    description: "Visual inspection confirmed no presence of Rosy Apple Aphid. Clear status.",
    tags: ["Inspection", "Pest Control"],
    type: "inspection"
  }
];

export const initialHarvestLogs: HarvestLog[] = [
  {
    id: "harv-1",
    date: "Oct 24, 2023",
    zone: "Zone A1 (North)",
    variety: "Gala",
    yieldTons: 42.5,
    gradeAPercent: 72,
    status: "Completed"
  },
  {
    id: "harv-2",
    date: "Oct 22, 2023",
    zone: "Zone B3 (Slope)",
    variety: "Honeycrisp",
    yieldTons: 28.1,
    gradeAPercent: 64,
    status: "Completed"
  },
  {
    id: "harv-3",
    date: "Oct 20, 2023",
    zone: "Zone A4 (South)",
    variety: "Fuji",
    yieldTons: 15.8,
    gradeAPercent: 81,
    status: "In Progress"
  },
  {
    id: "harv-4",
    date: "Oct 18, 2023",
    zone: "Zone C2 (East)",
    variety: "Granny Smith",
    yieldTons: 33.4,
    gradeAPercent: 52,
    status: "Completed"
  },
  {
    id: "harv-5",
    date: "Oct 12, 2023",
    zone: "Zone B2 (Flat)",
    variety: "Golden Delicious",
    yieldTons: 29.5,
    gradeAPercent: 61,
    status: "Completed"
  },
  {
    id: "harv-6",
    date: "Oct 05, 2023",
    zone: "Zone A2 (Valley)",
    variety: "Red Delicious",
    yieldTons: 38.0,
    gradeAPercent: 55,
    status: "Completed"
  },
  {
    id: "harv-7",
    date: "Sep 28, 2023",
    zone: "Zone D1 (Boundary)",
    variety: "Fuji",
    yieldTons: 21.3,
    gradeAPercent: 75,
    status: "Completed"
  }
];

export const initialUpcomingTasks: UpcomingTask[] = [
  {
    id: "task-1",
    title: "Irrigation Cycle",
    scheduledTime: "July 04, 2024, 05:00 AM",
    icon: "water_drop",
    code: "IRRI-404"
  },
  {
    id: "task-2",
    title: "Soil Nutrition Checkup",
    scheduledTime: "July 12, 2024, 09:00 AM",
    icon: "science",
    code: "NUTR-202"
  },
  {
    id: "task-3",
    title: "NDVI Satellite Mapping",
    scheduledTime: "July 18, 2024, 11:30 AM",
    icon: "satellite",
    code: "NDVI-909"
  }
];

export const initialFieldImages: FieldImage[] = [
  {
    id: "img-1",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUwbbyVHNJolyArsHLQ8bVkfsjiurSgSe7tKOTcLjG6kak0BWE7L6YH3tiYH-P_Xsto7QHQPsvZKJovIc0JXy4eRQg3L_FyV0Uf9bWGH2Q_fi76iEN_45IXybHqj6ZzNXGpXB0g1a2xtYyZsmKkYagrMIAqRUt9RAJVbhd_Ca_5L3ul7pojqdtlO0iBM86-4f5tUykNso2xb3C8aO7JXjewT82Pdhr935WIxjgNxeuLXakg-KRW2Wgamt8p-b20YpRvUC80x12B7sF",
    title: "JUN 28 - DETAIL ROW 4",
    date: "June 28, 2024"
  },
  {
    id: "img-2",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUzeJJQiWvETYYGpL3uEPteSsfFPVhU2QUMQJDun4wyX3cRlqhikrLWsSt-Oi9XDQRASB9vC5fX-4gVmSJckuB9cAU4froXEjiYcLdeJND98EBC3OVQqfV6ljG-Cc6r_XNSFe7Sej6J15_xRnp4JzbP2HjjXWz_JgcC4K_XiyGVp-idFO6MUhyaxPWYsuAu-tYMOrD3ysC9yydhnPbHVNuJyRooaYe0DWHdwmCAIIA5XLNnf4HNylf5LnZ4PmWEkvypc4YPrfW8qHL",
    title: "JUN 15 - PANORAMA NORTH",
    date: "June 15, 2024"
  }
];
