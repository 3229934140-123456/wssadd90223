import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import type { QueueItem } from '@/types';
import StatusBadge from '@/components/StatusBadge';
import { formatTime } from '@/utils';
import styles from './index.module.scss';

interface QueueCardProps {
  queue: QueueItem;
  isCurrent?: boolean;
}

const QueueCard: React.FC<QueueCardProps> = ({ queue, isCurrent }) => {
  return (
    <View className={classnames(styles.card, isCurrent && styles.current)}>
      <View className={styles.queueNumber}>
        <Text className={styles.number}>{queue.queueNumber}</Text>
        <Text className={styles.label}>号</Text>
      </View>

      <View className={styles.info}>
        <View className={styles.nameRow}>
          <Text className={styles.name}>{queue.customerName}</Text>
          <View className={styles.badges}>
            {queue.isNew && <StatusBadge type='new' />}
            {queue.hasPhoto && <StatusBadge type='photo' />}
          </View>
        </View>
        <Text className={styles.project}>{queue.project}</Text>
        {queue.consultantName && (
          <Text className={styles.consultant}>咨询师：{queue.consultantName}</Text>
        )}
      </View>

      <View className={styles.right}>
        <StatusBadge type={queue.status} size='medium' />
        {queue.callTime && (
          <Text className={styles.callTime}>{formatTime(queue.callTime)} 叫号</Text>
        )}
      </View>
    </View>
  );
};

export default QueueCard;
