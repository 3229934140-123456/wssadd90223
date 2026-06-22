import type { QueueItem } from '@/types';

export const mockQueue: QueueItem[] = [
  {
    id: 'q001',
    queueNumber: 101,
    customerName: '张女士',
    project: '双眼皮综合',
    isNew: true,
    hasPhoto: true,
    status: 'called',
    callTime: '2024-06-22 10:30',
    consultantId: 'con001',
    consultantName: '李咨询师'
  },
  {
    id: 'q002',
    queueNumber: 102,
    customerName: '王女士',
    project: '玻尿酸填充',
    isNew: false,
    hasPhoto: true,
    status: 'reception',
    callTime: '2024-06-22 10:20',
    consultantId: 'con001',
    consultantName: '李咨询师'
  },
  {
    id: 'q003',
    queueNumber: 103,
    customerName: '刘先生',
    project: '植发',
    isNew: true,
    hasPhoto: false,
    status: 'waiting'
  },
  {
    id: 'q004',
    queueNumber: 104,
    customerName: '林女士',
    project: '光子嫩肤',
    isNew: false,
    hasPhoto: true,
    status: 'waiting'
  },
  {
    id: 'q005',
    queueNumber: 105,
    customerName: '陈女士',
    project: '热玛吉四代',
    isNew: false,
    hasPhoto: true,
    status: 'reception',
    callTime: '2024-06-22 09:05',
    consultantId: 'con002',
    consultantName: '王咨询师'
  },
  {
    id: 'q006',
    queueNumber: 106,
    customerName: '赵女士',
    project: '瘦脸针+下颌缘提升',
    isNew: true,
    hasPhoto: true,
    status: 'waiting'
  },
  {
    id: 'q007',
    queueNumber: 107,
    customerName: '许先生',
    project: '腋臭手术',
    isNew: true,
    hasPhoto: true,
    status: 'waiting'
  },
  {
    id: 'q008',
    queueNumber: 108,
    customerName: '孙女士',
    project: '线雕提升',
    isNew: false,
    hasPhoto: true,
    status: 'reception',
    callTime: '2024-06-22 08:35',
    consultantId: 'con001',
    consultantName: '李咨询师'
  },
  {
    id: 'q009',
    queueNumber: 109,
    customerName: '何女士',
    project: '祛斑治疗',
    isNew: false,
    hasPhoto: true,
    status: 'waiting'
  },
  {
    id: 'q010',
    queueNumber: 110,
    customerName: '周女士',
    project: '拉皮手术',
    isNew: true,
    hasPhoto: true,
    status: 'waiting'
  },
  {
    id: 'q011',
    queueNumber: 111,
    customerName: '郭先生',
    project: '胡须种植',
    isNew: true,
    hasPhoto: false,
    status: 'waiting'
  },
  {
    id: 'q012',
    queueNumber: 112,
    customerName: '吴女士',
    project: '水光针',
    isNew: false,
    hasPhoto: true,
    status: 'reception',
    callTime: '2024-06-22 10:10',
    consultantId: 'con003',
    consultantName: '张咨询师'
  },
  {
    id: 'q013',
    queueNumber: 113,
    customerName: '马女士',
    project: '颈部除皱',
    isNew: false,
    hasPhoto: true,
    status: 'waiting'
  },
  {
    id: 'q014',
    queueNumber: 114,
    customerName: '高女士',
    project: '丰唇',
    isNew: true,
    hasPhoto: true,
    status: 'waiting'
  },
  {
    id: 'q015',
    queueNumber: 115,
    customerName: '郑女士',
    project: '隆鼻手术',
    isNew: true,
    hasPhoto: false,
    status: 'waiting'
  }
];

export const mockCurrentCalled = 101;
export const mockWaitingCount = 10;
export const mockQueueWarning = {
  show: true,
  message: '当前排队人数较多，建议缩短非关键沟通，优先处理预约到店客户',
  priorityCustomers: ['101张女士', '106赵女士', '110周女士']
};
