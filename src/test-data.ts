// Test data used by the unit tests. You do not need to change this file.
import type { ServiceRequest } from './types';

export const requests: ServiceRequest[] = [
  { id: 1, title: 'Broken street light', category: 'Lighting', priority: 2, status: 'Submitted', hoursOpen: 30 },
  { id: 2, title: 'Pothole on Main Street', category: 'Roads', priority: 1, status: 'In Review', hoursOpen: 2, assignee: 'clerk1' },
  { id: 3, title: 'Overflowing bin', category: 'Waste', priority: 4, status: 'Resolved', hoursOpen: 100 },
  { id: 4, title: 'Fallen tree in park', category: 'Parks', priority: 1, status: 'Submitted', hoursOpen: 6 },
  { id: 5, title: 'Flickering lamp post', category: 'Lighting', priority: 3, status: 'In Review', hoursOpen: 10, assignee: 'clerk2' },
];
