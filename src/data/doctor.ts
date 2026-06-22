import type { Doctor, Consultant } from '@/types';

export const mockDoctors: Doctor[] = [
  {
    id: 'd001',
    name: '李医生',
    title: '主任医师',
    department: '整形外科',
    specialty: '眼鼻综合整形、面部年轻化'
  },
  {
    id: 'd002',
    name: '王医生',
    title: '副主任医师',
    department: '整形外科',
    specialty: '隆胸、吸脂塑形'
  },
  {
    id: 'd003',
    name: '张医生',
    title: '主治医师',
    department: '皮肤美容科',
    specialty: '激光美容、注射微整形'
  },
  {
    id: 'd004',
    name: '刘医生',
    title: '主任医师',
    department: '毛发移植科',
    specialty: '植发、胡须种植、眉毛种植'
  },
  {
    id: 'd005',
    name: '陈医生',
    title: '副主任医师',
    department: '微整形科',
    specialty: '玻尿酸填充、肉毒素注射、线雕提升'
  }
];

export const mockCurrentConsultant: Consultant = {
  id: 'con001',
  name: '李咨询师',
  avatar: 'https://picsum.photos/id/1005/200/200',
  title: '资深咨询顾问',
  department: '咨询部',
  status: 'available',
  todayReceptionCount: 12,
  todayDealCount: 5
};

export const consultantStatusMap = {
  available: { label: '可接诊', color: '#00b42a' },
  away: { label: '暂离', color: '#ff7d00' },
  accompany: { label: '陪同医生', color: '#7b61ff' },
  checkout: { label: '成交录单中', color: '#2d7ff9' }
};
