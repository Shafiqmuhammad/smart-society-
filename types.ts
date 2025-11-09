export enum UserStatus {
  Active = 'Active',
  Inactive = 'Inactive',
}

export interface User {
  name: string;
  role: string;
  houseNo: string;
  contact: string;
  status: UserStatus;
}

export interface Activity {
  description: string;
  id: string;
}

// Resident Portal Types
export enum BillStatus {
  Paid = 'Paid',
  Due = 'Due',
}

export interface Bill {
  id: string;
  month: string;
  residentName?: string; 
  houseNo?: string;
  amount: number;
  dueDate: string;
  status: BillStatus;
  details?: { item: string; cost: number }[];
}

export enum RequestStatus {
  Submitted = 'Submitted',
  InProgress = 'In Progress',
  Completed = 'Completed',
  Rejected = 'Rejected',
  Assigned = 'Assigned',
}

export interface ServiceRequest {
  id: string;
  type: string;
  submittedDate: string;
  status: RequestStatus;
  residentName?: string;
  houseNo?: string;
  workerId?: string; 
  resolutionTime?: string;
}

export interface Application {
  id: string;
  type: string;
  submittedDate: string;
  status: RequestStatus;
  residentName?: string;
  houseNo?: string;
}

// Management Portal Types
export enum WorkerStatus {
    Available = 'Available',
    Busy = 'Busy',
    OnLeave = 'On Leave',
}

export interface Worker {
    id: string;
    name: string;
    specialty: string;
    status: WorkerStatus;
    completedTasks: number;
    avgResolutionTime: string;
}
