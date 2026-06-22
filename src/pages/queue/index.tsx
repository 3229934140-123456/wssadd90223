import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import { mockQueue, mockCurrentCalled, mockWaitingCount, mockQueueWarning } from '@/data/queue';
import type { QueueItem } from '@/types';
import QueueCard from '@/components/QueueCard';
import StateSwitcher from '@/components/StateSwitcher';
import { useAppStore } from '@/store/useAppStore';
import dayjs from 'dayjs';
import styles from './index.module.scss';

type TabType = 'all' | 'waiting' | 'called' | 'reception';

const QueuePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [queue, setQueue] = useState<QueueItem[]>(mockQueue);
  const [showStateModal, setShowStateModal] = useState(false);
  const [currentTime, setCurrentTime] = useState(dayjs().format('HH:mm'));
  const { vibration, simulateNewCall } = useAppStore();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(dayjs().format('HH:mm'));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  useDidShow(() => {
    console.log('[QueuePage] 页面显示');
  });

  const onPullDownRefresh = useCallback(() => {
    console.log('[QueuePage] 下拉刷新');
    setTimeout(() => {
      setQueue([...mockQueue]);
      Taro.stopPullDownRefresh();
      Taro.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1000
      });
    }, 1000);
  }, []);

  useEffect(() => {
    Taro.eventCenter.on('pullDownRefresh', onPullDownRefresh);
    return () => {
      Taro.eventCenter.off('pullDownRefresh', onPullDownRefresh);
    };
  }, [onPullDownRefresh]);

  const filteredQueue = queue.filter((item) => {
    if (activeTab === 'all') return true;
    return item.status === activeTab;
  });

  const stats = {
    waiting: queue.filter((item) => item.status === 'waiting').length,
    called: queue.filter((item) => item.status === 'called').length,
    reception: queue.filter((item) => item.status === 'reception').length
  };

  const handleFabClick = () => {
    vibration(100);
    setShowStateModal(true);
  };

  const tabs: Array<{ value: TabType; label: string; count: number }> = [
    { value: 'all', label: '全部', count: queue.length },
    { value: 'waiting', label: '等待', count: stats.waiting },
    { value: 'called', label: '已叫号', count: stats.called },
    { value: 'reception', label: '接诊中', count: stats.reception }
  ];

  return (
    <ScrollView
      className={styles.page}
      scrollY
      refresherEnabled
      refresherTriggered={false}
      onRefresherRefresh={onPullDownRefresh}
    >
      <View className={styles.currentCard}>
        <View className={styles.currentHeader}>
          <Text className={styles.currentTitle}>当前叫号</Text>
          <Text className={styles.currentTime}>{currentTime}</Text>
        </View>
        <View className={styles.currentBody}>
          <View className={styles.numberWrap}>
            <Text className={styles.currentNumber}>{mockCurrentCalled}</Text>
            <Text className={styles.numberLabel}>号</Text>
          </View>
          <View className={styles.stats}>
            <View className={styles.statItem}>
              <Text className={styles.statValue}>{stats.waiting}</Text>
              <Text className={styles.statLabel}>等待</Text>
            </View>
            <View className={styles.statItem}>
              <Text className={styles.statValue}>{stats.reception}</Text>
              <Text className={styles.statLabel}>接诊中</Text>
            </View>
            <View className={styles.statItem}>
              <Text className={styles.statValue}>{mockWaitingCount}</Text>
              <Text className={styles.statLabel}>总等待</Text>
            </View>
          </View>
        </View>
        <Button className={styles.testCallBtn} onClick={simulateNewCall}>
          模拟新叫号（测试）
        </Button>
      </View>

      {mockQueueWarning.show && (
        <View className={styles.warningBox}>
          <View className={styles.warningHeader}>
            <Text className={styles.warningIcon}>⚠️</Text>
            <Text className={styles.warningTitle}>排队预警</Text>
          </View>
          <Text className={styles.warningContent}>{mockQueueWarning.message}</Text>
          <View className={styles.priorityList}>
            {mockQueueWarning.priorityCustomers.map((customer, index) => (
              <Text key={index} className={styles.priorityTag}>
                优先：{customer}
              </Text>
            ))}
          </View>
        </View>
      )}

      <View className={styles.tabs}>
        {tabs.map((tab) => (
          <View
            key={tab.value}
            className={classnames(styles.tabItem, activeTab === tab.value && styles.active)}
            onClick={() => setActiveTab(tab.value)}
          >
            <Text className={styles.tabText}>
              {tab.label} ({tab.count})
            </Text>
          </View>
        ))}
      </View>

      <View className={styles.list}>
        {filteredQueue.length > 0 ? (
          filteredQueue.map((item) => (
            <QueueCard
              key={item.id}
              queue={item}
              isCurrent={item.queueNumber === mockCurrentCalled}
            />
          ))
        ) : (
          <View className={styles.empty}>
            <Text className={styles.emptyIcon}>📭</Text>
            <Text className={styles.emptyText}>暂无排队数据</Text>
          </View>
        )}
      </View>

      <View className={styles.fab} onClick={handleFabClick}>
        <Text className={styles.fabIcon}>🔄</Text>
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

export default QueuePage;
