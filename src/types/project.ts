export type ProjectStatus = "Active" | "Inactive" | "Completed";

export interface Project {
  id: string;
  projectName: string;
  latitude: number;
  longitude: number;
  status: ProjectStatus;
  lastUpdated: string; // ISO string
}
