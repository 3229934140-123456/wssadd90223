import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';

interface StatusBadgeProps {
  type: 'pending' | 'reception' | 'completed' | 'waiting' | 'called' | 'new' | 'photo' | 'deal' | 'follow' | 'lost';
  text?: string;
  size?: 'small' | 'medium';
}

const statusTextMap: Record<string, string> = {
  pending: '待接诊',
  reception: '接诊中',
  completed: '已完成',
  waiting: '等待中',
  called: '已叫号',
  new: '新客',
  photo: '已建档',
  deal: '成交',
  follow: '待跟进',
  lost: '流失'
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ type, text, size = 'small' }) => {
  const displayText = text || statusTextMap[type] || type;

  return (
    <View className={classnames(styles.badge, styles[type], styles[size])}>
      <Text className={styles.text}>{displayText}</Text>
    </View>
  );
};

export default StatusBadge;
