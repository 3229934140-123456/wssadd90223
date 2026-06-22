import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import type { ConsultantStatus } from '@/types';
import { consultantStatusMap } from '@/data/doctor';
import { useAppStore } from '@/store/useAppStore';
import styles from './index.module.scss';

interface StateSwitcherProps {
  onClose?: () => void;
}

const statusOptions: Array<{
  value: ConsultantStatus;
  label: string;
  color: string;
  icon: string;
}> = [
  { value: 'available', label: '可接诊', color: '#00b42a', icon: '✅' },
  { value: 'away', label: '暂离', color: '#ff7d00', icon: '🚶' },
  { value: 'accompany', label: '陪同医生', color: '#7b61ff', icon: '👨‍⚕️' },
  { value: 'checkout', label: '成交录单中', color: '#2d7ff9', icon: '💰' }
];

const StateSwitcher: React.FC<StateSwitcherProps> = ({ onClose }) => {
  const { consultantStatus, setConsultantStatus, vibration } = useAppStore();

  const handleSelect = (status: ConsultantStatus) => {
    setConsultantStatus(status);
    vibration([100, 50, 100]);
    Taro.showToast({
      title: `状态已切换为：${consultantStatusMap[status].label}`,
      icon: 'success',
      duration: 1500
    });
    console.log('[StateSwitcher] 切换状态:', status);
    onClose?.();
  };

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.title}>切换状态</Text>
        <View className={styles.current}>
          <Text className={styles.currentLabel}>当前：</Text>
          <View
            className={styles.currentBadge}
            style={{ backgroundColor: `${consultantStatusMap[consultantStatus].color}15` }}
          >
            <Text style={{ color: consultantStatusMap[consultantStatus].color }}>
              {consultantStatusMap[consultantStatus].label}
            </Text>
          </View>
        </View>
      </View>

      <View className={styles.options}>
        {statusOptions.map((option) => (
          <View
            key={option.value}
            className={classnames(
              styles.option,
              consultantStatus === option.value && styles.active
            )}
            style={consultantStatus === option.value ? { borderColor: option.color } : {}}
            onClick={() => handleSelect(option.value)}
          >
            <View className={styles.optionIcon}>
              <Text>{option.icon}</Text>
            </View>
            <View className={styles.optionInfo}>
              <Text
                className={styles.optionLabel}
                style={consultantStatus === option.value ? { color: option.color } : {}}
              >
                {option.label}
              </Text>
            </View>
            {consultantStatus === option.value && (
              <View className={styles.checkIcon} style={{ backgroundColor: option.color }}>
                <Text className={styles.checkText}>✓</Text>
              </View>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

export default StateSwitcher;
