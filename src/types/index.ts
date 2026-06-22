export type CustomerStatus = 'pending' | 'reception' | 'completed';
export type ConsultantStatus = 'available' | 'away' | 'accompany' | 'checkout';
export type MessageType = 'call' | 'system' | 'referral';
export type CheckoutResult = 'deal' | 'follow' | 'lost';

export interface Customer {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  age: number;
  gender: 'male' | 'female';
  isNew: boolean;
  hasPhoto: boolean;
  source: string;
  project: string;
  queueNumber: number;
  status: CustomerStatus;
  consultantId: string;
  consultantName: string;
  appointmentTime: string;
  arrivalTime?: string;
  receptionStartTime?: string;
  receptionEndTime?: string;
  receptionistNote?: string;
  contraindications?: string[];
  preliminaryPlan?: string;
  budgetRange?: string;
  nextStep?: string;
  checkoutResult?: CheckoutResult;
  checkoutNote?: string;
}

export interface QueueItem {
  id: string;
  queueNumber: number;
  customerName: string;
  project: string;
  isNew: boolean;
  hasPhoto: boolean;
  status: 'waiting' | 'called' | 'reception';
  callTime?: string;
  consultantId?: string;
  consultantName?: string;
}

export interface Message {
  id: string;
  type: MessageType;
  title: string;
  content: string;
  time: string;
  read: boolean;
  customerId?: string;
  customerName?: string;
}

export interface Consultant {
  id: string;
  name: string;
  avatar: string;
  title: string;
  department: string;
  status: ConsultantStatus;
  todayReceptionCount: number;
  todayDealCount: number;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  department: string;
  specialty: string;
}
