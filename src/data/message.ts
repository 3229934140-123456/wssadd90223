import type { Message } from '@/types';

export const mockMessages: Message[] = [
  {
    id: 'm001',
    type: 'call',
    title: '叫号提醒',
    content: '请接诊101号张女士，预约项目：双眼皮综合',
    time: '10:30',
    read: false,
    customerId: 'c001',
    customerName: '张女士'
  },
  {
    id: 'm002',
    type: 'referral',
    title: '转诊请求',
    content: '王医生请求您转诊102号王女士进行医生面诊',
    time: '10:25',
    read: false,
    customerId: 'c002',
    customerName: '王女士'
  },
  {
    id: 'm003',
    type: 'system',
    title: '系统通知',
    content: '今日预约客户共25位，已完成8位，待接诊17位',
    time: '08:00',
    read: true
  },
  {
    id: 'm004',
    type: 'call',
    title: '叫号提醒',
    content: '请接诊105号陈女士，预约项目：热玛吉四代',
    time: '09:05',
    read: true,
    customerId: 'c004',
    customerName: '陈女士'
  },
  {
    id: 'm005',
    type: 'system',
    title: '排队预警',
    content: '当前等待人数已达15人，请注意控制单客接诊时间',
    time: '10:15',
    read: false
  },
  {
    id: 'm006',
    type: 'referral',
    title: '转诊完成',
    content: '102号王女士已转诊至李医生处面诊',
    time: '10:20',
    read: true,
    customerId: 'c002',
    customerName: '王女士'
  },
  {
    id: 'm007',
    type: 'system',
    title: '培训通知',
    content: '今日18:00在会议室进行新品培训，请准时参加',
    time: '昨天',
    read: true
  },
  {
    id: 'm008',
    type: 'call',
    title: '叫号提醒',
    content: '请接诊108号孙女士，预约项目：线雕提升',
    time: '08:35',
    read: true,
    customerId: 'c006',
    customerName: '孙女士'
  }
];
