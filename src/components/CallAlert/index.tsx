import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useAppStore } from '@/store/useAppStore';
import type { Message } from '@/types';
import styles from './index.module.scss';

const CallAlert: React.FC = () => {
  const { messages, vibration } = useAppStore();
  const [visible, setVisible] = useState(false);
  const [currentCall, setCurrentCall] = useState<Message | null>(null);
  const [shownIds, setShownIds] = useState<Set<string>>(new Set());

  const latestUnreadCall = messages.find((m) => m.type === 'call' && !m.read);

  useEffect(() => {
    if (latestUnreadCall && !shownIds.has(latestUnreadCall.id)) {
      setCurrentCall(latestUnreadCall);
      setVisible(true);
      setShownIds((prev) => new Set(prev).add(latestUnreadCall.id));
      vibration([200, 100, 200, 100, 200]);

      const timer = setTimeout(() => {
        setVisible(false);
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [latestUnreadCall, shownIds, vibration]);

  const handleAccept = useCallback(() => {
    if (currentCall?.customerId) {
      Taro.navigateTo({
        url: `/pages/customer-detail/index?id=${currentCall.customerId}`
      });
    }
    setVisible(false);
    vibration(100);
  }, [currentCall, vibration]);

  const handleClose = useCallback(() => {
    setVisible(false);
    vibration(50);
  }, [vibration]);

  if (!visible || !currentCall) {
    return null;
  }

  return (
    <View className={styles.alertWrap}>
      <View className={styles.alertBox} onClick={handleAccept}>
        <View className={styles.alertIcon}>
          <Text>🔔</Text>
        </View>
        <View className={styles.alertContent}>
          <Text className={styles.alertTitle}>新的叫号提醒</Text>
          <Text className={styles.alertText}>{currentCall.content}</Text>
        </View>
        <Button className={styles.alertBtn} onClick={(e) => { e.stopPropagation(); handleAccept(); }}>
          立即接诊
        </Button>
        <View className={styles.closeBtn} onClick={(e) => { e.stopPropagation(); handleClose(); }}>
          <Text>✕</Text>
        </View>
      </View>
    </View>
  );
};

export default CallAlert;
