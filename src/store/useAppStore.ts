import { create } from 'zustand';
import type { ConsultantStatus, Customer, Message, ReferralRecord, NoteRecord } from '@/types';
import { mockCustomers } from '@/data/customer';
import { mockMessages } from '@/data/message';
import { mockCurrentConsultant, consultantStatusMap, mockDoctors } from '@/data/doctor';
import dayjs from 'dayjs';



const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('[Store] 从 localStorage 加载失败:', e);
  }
  return defaultValue;
};

const saveToStorage = <T>(key: string, value: T): void => {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (e) {
    console.error('[Store] 保存到 localStorage 失败:', e);
  }
};

const initialCustomers = loadFromStorage('customers', mockCustomers);
const initialMessages = loadFromStorage('messages', mockMessages);
const initialConsultantStatus = loadFromStorage<ConsultantStatus>(
  'consultantStatus',
  mockCurrentConsultant.status
);

interface AppState {
  consultantStatus: ConsultantStatus;
  setConsultantStatus: (status: ConsultantStatus) => void;
  customers: Customer[];
  updateCustomer: (id: string, data: Partial<Customer>) => void;
  addReferral: (customerId: string, doctorId: string, reason: string) => ReferralRecord;
  addNote: (customerId: string, source: 'receptionist' | 'consultant' | 'doctor', sourceName: string, content: string) => NoteRecord;
  messages: Message[];
  markMessageRead: (id: string) => void;
  markAllMessagesRead: () => void;
  addCallMessage: (customer: Customer) => void;
  addReferralMessage: (referral: ReferralRecord, customerName: string) => void;
  currentConsultant: typeof mockCurrentConsultant;
  unreadCount: () => number;
  vibration: (pattern?: number | number[]) => void;
  simulateNewCall: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  consultantStatus: initialConsultantStatus,
  setConsultantStatus: (status) => {
    set({ consultantStatus: status });
    saveToStorage('consultantStatus', status);
    console.log('[AppStore] 更新咨询师状态:', consultantStatusMap[status].label);
  },

  customers: initialCustomers,
  updateCustomer: (id, data) => {
    set((state) => ({
      customers: state.customers.map((c) =>
        c.id === id ? { ...c, ...data } : c
      )
    }));
    setTimeout(() => {
      saveToStorage('customers', get().customers);
    }, 0);
    console.log('[AppStore] 更新顾客信息:', id, data);
  },

  addReferral: (customerId, doctorId, reason) => {
    const doctor = mockDoctors.find((d) => d.id === doctorId);
    const referral: ReferralRecord = {
      id: `ref_${Date.now()}`,
      customerId,
      doctorId,
      doctorName: doctor?.name || '未知医生',
      doctorTitle: doctor?.title || '',
      reason,
      status: 'ongoing',
      createTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      consultantId: mockCurrentConsultant.id,
      consultantName: mockCurrentConsultant.name
    };

    set((state) => ({
      customers: state.customers.map((c) =>
        c.id === customerId
          ? { ...c, referralRecords: [referral, ...c.referralRecords] }
          : c
      )
    }));

    setTimeout(() => {
      saveToStorage('customers', get().customers);
    }, 0);

    const customer = get().customers.find((c) => c.id === customerId);
    if (customer) {
      get().addReferralMessage(referral, customer.name);
    }

    console.log('[AppStore] 添加转诊记录:', referral);
    return referral;
  },

  addNote: (customerId, source, sourceName, content) => {
    const note: NoteRecord = {
      id: `note_${Date.now()}`,
      customerId,
      source,
      sourceName,
      content,
      createTime: dayjs().format('YYYY-MM-DD HH:mm:ss')
    };

    set((state) => ({
      customers: state.customers.map((c) =>
        c.id === customerId ? { ...c, notes: [note, ...c.notes] } : c
      )
    }));

    setTimeout(() => {
      saveToStorage('customers', get().customers);
    }, 0);

    console.log('[AppStore] 添加备注:', note);
    return note;
  },

  messages: initialMessages,
  markMessageRead: (id) => {
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, read: true } : m
      )
    }));
    setTimeout(() => {
      saveToStorage('messages', get().messages);
    }, 0);
  },

  markAllMessagesRead: () => {
    set((state) => ({
      messages: state.messages.map((m) => ({ ...m, read: true }))
    }));
    setTimeout(() => {
      saveToStorage('messages', get().messages);
    }, 0);
  },

  addCallMessage: (customer) => {
    const message: Message = {
      id: `msg_${Date.now()}`,
      type: 'call',
      title: '新的叫号提醒',
      content: `${customer.name}（${customer.queueNumber}号）已叫号，请及时接诊`,
      time: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      read: false,
      customerId: customer.id,
      customerName: customer.name
    };

    set((state) => ({
      messages: [message, ...state.messages]
    }));

    setTimeout(() => {
      saveToStorage('messages', get().messages);
    }, 0);

    get().vibration([200, 100, 200, 100, 200]);
    console.log('[AppStore] 添加叫号消息:', message);
  },

  addReferralMessage: (referral, customerName) => {
    const message: Message = {
      id: `msg_${Date.now()}_ref`,
      type: 'referral',
      title: '转诊请求已提交',
      content: `${customerName}已转诊给${referral.doctorName}，请陪同前往面诊`,
      time: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      read: false,
      customerId: referral.customerId,
      customerName
    };

    set((state) => ({
      messages: [message, ...state.messages]
    }));

    setTimeout(() => {
      saveToStorage('messages', get().messages);
    }, 0);

    console.log('[AppStore] 添加转诊消息:', message);
  },

  currentConsultant: mockCurrentConsultant,
  unreadCount: () => get().messages.filter((m) => !m.read).length,

  vibration: (pattern = 200) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(pattern);
      }
      console.log('[AppStore] 触发震动提醒');
    } catch (e) {
      console.error('[AppStore] 震动失败:', e);
    }
  },

  simulateNewCall: () => {
    const pendingCustomers = get().customers.filter(
      (c) => c.status === 'pending' && c.consultantId === mockCurrentConsultant.id
    );
    if (pendingCustomers.length > 0) {
      const customer = pendingCustomers[0];
      get().addCallMessage(customer);
      console.log('[AppStore] 模拟新叫号:', customer.name);
    }
  }
}));
