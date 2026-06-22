import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import type { Message } from '@/types';
import styles from './index.module.scss';

interface MessageItemProps {
  message: Message;
  onClick?: () => void;
}

const typeIconMap: Record<string, string> = {
  call: '🔔',
  system: '📢',
  referral: '👨‍⚕️'
};

const MessageItem: React.FC<MessageItemProps> = ({ message, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (message.customerId) {
      Taro.navigateTo({
        url: `/pages/customer-detail/index?id=${message.customerId}`
      });
    }
  };

  return (
    <View className={styles.item} onClick={handleClick}>
      <View className={classnames(styles.icon, styles[message.type])}>
        <Text className={styles.iconText}>{typeIconMap[message.type] || '📋'}</Text>
        {!message.read && <View className={styles.dot} />}
      </View>

      <View className={styles.content}>
        <View className={styles.header}>
          <Text className={styles.title}>{message.title}</Text>
          <Text className={styles.time}>{message.time}</Text>
        </View>
        <Text className={styles.desc}>{message.content}</Text>
      </View>
    </View>
  );
};

export default MessageItem;
