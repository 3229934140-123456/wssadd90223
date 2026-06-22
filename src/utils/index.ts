import dayjs from 'dayjs';

export const formatTime = (dateStr: string): string => {
  return dayjs(dateStr).format('HH:mm');
};

export const formatDate = (dateStr: string): string => {
  return dayjs(dateStr).format('YYYY-MM-DD HH:mm');
};

export const getStatusLabel = (status: string): string => {
  const statusMap: Record<string, string> = {
    pending: '待接诊',
    reception: '接诊中',
    completed: '已完成',
    waiting: '等待中',
    called: '已叫号'
  };
  return statusMap[status] || status;
};

export const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    pending: '#ff7d00',
    reception: '#2d7ff9',
    completed: '#00b42a',
    waiting: '#86909c',
    called: '#7b61ff'
  };
  return colorMap[status] || '#86909c';
};

export const getCheckoutResultLabel = (result: string): string => {
  const map: Record<string, string> = {
    deal: '成交',
    follow: '待跟进',
    lost: '流失'
  };
  return map[result] || result;
};

export const getCheckoutResultColor = (result: string): string => {
  const map: Record<string, string> = {
    deal: '#00b42a',
    follow: '#ff7d00',
    lost: '#f53f3f'
  };
  return map[result] || '#86909c';
};

export const calculateDuration = (start: string, end?: string): string => {
  if (!start) return '--';
  const startTime = dayjs(start);
  const endTime = end ? dayjs(end) : dayjs();
  const minutes = endTime.diff(startTime, 'minute');
  if (minutes < 60) return `${minutes}分钟`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`;
};
