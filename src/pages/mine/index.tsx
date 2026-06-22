import React, { useState } from 'react';
import { View, Text, Image, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useAppStore } from '@/store/useAppStore';
import { consultantStatusMap } from '@/data/doctor';
import StateSwitcher from '@/components/StateSwitcher';
import styles from './index.module.scss';

const MinePage: React.FC = () => {
  const [showStateModal, setShowStateModal] = useState(false);
  const { consultantStatus, currentConsultant, customers, vibration } = useAppStore();

  useDidShow(() => {
    console.log('[MinePage] 页面显示');
  });

  const myCustomers = customers.filter((c) => c.consultantId === 'con001');
  const todayCompleted = myCustomers.filter((c) => c.status === 'completed').length;
  const todayDeal = myCustomers.filter((c) => c.checkoutResult === 'deal').length;
  const dealRate = todayCompleted > 0 ? Math.round((todayDeal / todayCompleted) * 100) : 0;

  const handleChangeStatus = () => {
    vibration(100);
    setShowStateModal(true);
  };

  const handleMenuClick = (type: string) => {
    vibration(50);
    console.log('[MinePage] 点击菜单项:', type);
    Taro.showToast({
      title: '功能开发中...',
      icon: 'none',
      duration: 1500
    });
  };

  const menuItems = [
    { icon: '⚙️', text: '设置', type: 'settings' },
    { icon: '📊', text: '业绩统计', type: 'stats' },
    { icon: '📖', text: '帮助中心', type: 'help' },
    { icon: 'ℹ️', text: '关于我们', type: 'about' }
  ];

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <View className={styles.profile}>
          <Image
            className={styles.avatar}
            src={currentConsultant.avatar}
            mode='aspectFill'
            onError={(e) => console.error('[MinePage] 头像加载失败:', e)}
          />
          <View className={styles.profileInfo}>
            <Text className={styles.name}>{currentConsultant.name}</Text>
            <Text className={styles.title}>{currentConsultant.title}</Text>
            <Text className={styles.dept}>{currentConsultant.department}</Text>
          </View>
        </View>
      </View>

      <View className={styles.statusCard}>
        <View className={styles.statusHeader}>
          <Text className={styles.statusLabel}>当前状态</Text>
          <View className={styles.statusBadge}>
            <View
              className={styles.statusDot}
              style={{ backgroundColor: consultantStatusMap[consultantStatus].color }}
            />
            <Text
              className={styles.statusText}
              style={{ color: consultantStatusMap[consultantStatus].color }}
            >
              {consultantStatusMap[consultantStatus].label}
            </Text>
          </View>
        </View>
        <Button className={styles.changeBtn} onClick={handleChangeStatus}>
          切换状态
        </Button>
      </View>

      <View className={styles.statsCard}>
        <Text className={styles.statsTitle}>今日业绩</Text>
        <View className={styles.statsGrid}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{currentConsultant.todayReceptionCount}</Text>
            <Text className={styles.statLabel}>接诊人数</Text>
          </View>
          <View className={styles.statDivider} />
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{currentConsultant.todayDealCount}</Text>
            <Text className={styles.statLabel}>成交人数</Text>
          </View>
          <View className={styles.statDivider} />
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{dealRate}%</Text>
            <Text className={styles.statLabel}>成交率</Text>
          </View>
        </View>
      </View>

      <View className={styles.menuCard}>
        {menuItems.map((item) => (
          <View
            key={item.type}
            className={styles.menuItem}
            onClick={() => handleMenuClick(item.type)}
          >
            <View className={styles.menuIcon}>
              <Text>{item.icon}</Text>
            </View>
            <Text className={styles.menuText}>{item.text}</Text>
            <Text className={styles.menuArrow}>›</Text>
          </View>
        ))}
      </View>

      {showStateModal && (
        <View className={styles.modalMask} onClick={() => setShowStateModal(false)}>
          <View className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <StateSwitcher onClose={() => setShowStateModal(false)} />
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default MinePage;
