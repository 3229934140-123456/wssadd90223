import { create } from 'zustand';
import type { ConsultantStatus, Customer, Message } from '@/types';
import { mockCustomers } from '@/data/customer';
import { mockMessages } from '@/data/message';
import { mockCurrentConsultant, consultantStatusMap } from '@/data/doctor';

interface AppState {
  consultantStatus: ConsultantStatus;
  setConsultantStatus: (status: ConsultantStatus) => void;
  customers: Customer[];
  updateCustomer: (id: string, data: Partial<Customer>) => void;
  messages: Message[];
  markMessageRead: (id: string) => void;
  markAllMessagesRead: () => void;
  currentConsultant: typeof mockCurrentConsultant;
  unreadCount: () => number;
  vibration: (pattern?: number | number[]) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  consultantStatus: mockCurrentConsultant.status,
  setConsultantStatus: (status) => {
    set({ consultantStatus: status });
    console.log('[AppStore] 更新咨询师状态:', consultantStatusMap[status].label);
  },
  customers: mockCustomers,
  updateCustomer: (id, data) => {
    set((state) => ({
      customers: state.customers.map((c) =>
        c.id === id ? { ...c, ...data } : c
      )
    }));
    console.log('[AppStore] 更新顾客信息:', id, data);
  },
  messages: mockMessages,
  markMessageRead: (id) => {
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, read: true } : m
      )
    }));
  },
  markAllMessagesRead: () => {
    set((state) => ({
      messages: state.messages.map((m) => ({ ...m, read: true }))
    }));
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
  }
}));
