import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import type { Customer } from '@/types';
import StatusBadge from '@/components/StatusBadge';
import { formatTime } from '@/utils';
import styles from './index.module.scss';

interface CustomerCardProps {
  customer: Customer;
  onClick?: () => void;
}

const CustomerCard: React.FC<CustomerCardProps> = ({ customer, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/customer-detail/index?id=${customer.id}`
      });
    }
  };

  return (
    <View className={styles.card} onClick={handleClick}>
      <View className={styles.header}>
        <Image
          className={styles.avatar}
          src={customer.avatar}
          mode='aspectFill'
          onError={(e) => console.error('[CustomerCard] 头像加载失败:', e)}
        />
        <View className={styles.info}>
          <View className={styles.nameRow}>
            <Text className={styles.name}>{customer.name}</Text>
            <View className={styles.badges}>
              {customer.isNew && <StatusBadge type='new' />}
              {customer.hasPhoto && <StatusBadge type='photo' />}
            </View>
          </View>
          <View className={styles.metaRow}>
            <Text className={styles.meta}>
              {customer.gender === 'female' ? '女' : '男'} · {customer.age}岁
            </Text>
            <Text className={styles.queueNo}>
              {customer.queueNumber}号
            </Text>
          </View>
        </View>
        <View className={styles.statusWrap}>
          <StatusBadge type={customer.status} size='medium' />
        </View>
      </View>

      <View className={styles.divider} />

      <View className={styles.body}>
        <View className={styles.row}>
          <Text className={styles.label}>预约项目</Text>
          <Text className={styles.value}>{customer.project}</Text>
        </View>
        <View className={styles.row}>
          <Text className={styles.label}>来源渠道</Text>
          <Text className={styles.value}>{customer.source}</Text>
        </View>
        <View className={styles.row}>
          <Text className={styles.label}>预约时间</Text>
          <Text className={styles.value}>{formatTime(customer.appointmentTime)}</Text>
        </View>
      </View>

      {customer.receptionistNote && (
        <View className={styles.noteBox}>
          <Text className={styles.noteLabel}>前台备注</Text>
          <Text className={styles.noteContent}>{customer.receptionistNote}</Text>
        </View>
      )}

      {customer.contraindications && customer.contraindications.length > 0 && (
        <View className={styles.warningBox}>
          <Text className={styles.warningIcon}>⚠️</Text>
          <Text className={styles.warningText}>
            禁忌：{customer.contraindications.join('、')}
          </Text>
        </View>
      )}
    </View>
  );
};

export default CustomerCard;
