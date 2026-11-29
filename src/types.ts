// Shared types for the checkpoint. You do not need to change this file.

export type Status = 'Submitted' | 'In Review' | 'Resolved';

export type Category = 'Roads' | 'Lighting' | 'Parks' | 'Waste';

export type ServiceRequest = {
  id: number;
  title: string;
  category: Category;
  priority: number; // 1 (most urgent) to 5
  status: Status;
  hoursOpen: number;
  assignee?: string;
};
