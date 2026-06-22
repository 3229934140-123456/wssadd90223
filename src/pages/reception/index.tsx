import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import { useAppStore } from '@/store/useAppStore';
import type { Customer } from '@/types';
import CustomerCard from '@/components/CustomerCard';
import StatusBadge from '@/components/StatusBadge';
import dayjs from 'dayjs';
import styles from './index.module.scss';

type TabType = 'pending' | 'reception' | 'completed';

const ReceptionPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('pending');
  const { customers, updateCustomer, vibration } = useAppStore();

  useDidShow(() => {
    console.log('[ReceptionPage] 页面显示');
  });

  const onPullDownRefresh = useCallback(() => {
    console.log('[ReceptionPage] 下拉刷新');
    setTimeout(() => {
      Taro.stopPullDownRefresh();
      Taro.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1000
      });
    }, 800);
  }, []);

  const myCustomers = customers.filter((c) => c.consultantId === 'con001');

  const filteredCustomers = myCustomers.filter((c) => c.status === activeTab);

  const stats = {
    pending: myCustomers.filter((c) => c.status === 'pending').length,
    reception: myCustomers.filter((c) => c.status === 'reception').length,
    completed: myCustomers.filter((c) => c.status === 'completed').length
  };

  const handleStartReception = (customer: Customer) => {
    vibration([100, 50, 100]);
    updateCustomer(customer.id, {
      status: 'reception',
      receptionStartTime: dayjs().format('YYYY-MM-DD HH:mm:ss')
    });
    Taro.showToast({
      title: `已开始接诊${customer.name}`,
      icon: 'success',
      duration: 1500
    });
    console.log('[ReceptionPage] 开始接诊:', customer.id, customer.name);
  };

  const handleCheckout = (customer: Customer) => {
    vibration(100);
    Taro.navigateTo({
      url: `/pages/checkout/index?id=${customer.id}`
    });
  };

  const handleViewDetail = (customer: Customer) => {
    Taro.navigateTo({
      url: `/pages/customer-detail/index?id=${customer.id}`
    });
  };

  const tabs: Array<{ value: TabType; label: string; count: number }> = [
    { value: 'pending', label: '待接诊', count: stats.pending },
    { value: 'reception', label: '接诊中', count: stats.reception },
    { value: 'completed', label: '已完成', count: stats.completed }
  ];

  const renderCardWithActions = (customer: Customer) => (
    <View key={customer.id}>
      <CustomerCard customer={customer} onClick={() => handleViewDetail(customer)} />
      <View className={styles.cardActions}>
        {customer.status === 'pending' && (
          <Button
            className={classnames(styles.actionBtn, styles.primary)}
            onClick={(e) => {
              e.stopPropagation();
              handleStartReception(customer);
            }}
          >
            开始接诊
          </Button>
        )}
        {customer.status === 'reception' && (
          <>
            <Button
              className={classnames(styles.actionBtn, styles.outline)}
              onClick={(e) => {
                e.stopPropagation();
                Taro.navigateTo({
                  url: `/pages/referral/index?id=${customer.id}`
                });
              }}
            >
              转诊医生
            </Button>
            <Button
              className={classnames(styles.actionBtn, styles.success)}
              onClick={(e) => {
                e.stopPropagation();
                handleCheckout(customer);
              }}
            >
              结束接诊
            </Button>
          </>
        )}
        {customer.status === 'completed' && customer.checkoutResult && (
          <StatusBadge type={customer.checkoutResult} size='medium' />
        )}
      </View>
    </View>
  );

  const getEmptyContent = () => {
    switch (activeTab) {
      case 'pending':
        return { icon: '✅', text: '暂无待接诊顾客', desc: '您当前没有需要接诊的顾客' };
      case 'reception':
        return { icon: '💬', text: '暂无接诊中顾客', desc: '开始接诊后顾客会显示在这里' };
      case 'completed':
        return { icon: '🎉', text: '暂无已完成顾客', desc: '完成接诊的顾客会显示在这里' };
      default:
        return { icon: '📭', text: '暂无数据', desc: '' };
    }
  };

  const emptyContent = getEmptyContent();

  return (
    <ScrollView
      className={styles.page}
      scrollY
      refresherEnabled
      refresherTriggered={false}
      onRefresherRefresh={onPullDownRefresh}
    >
      <View className={styles.summaryCard}>
        <Text className={styles.summaryTitle}>今日接诊统计</Text>
        <View className={styles.summaryStats}>
          <View className={styles.summaryItem}>
            <Text className={styles.summaryNumber}>{stats.pending}</Text>
            <Text className={styles.summaryLabel}>待接诊</Text>
          </View>
          <View className={styles.summaryDivider} />
          <View className={styles.summaryItem}>
            <Text className={styles.summaryNumber}>{stats.reception}</Text>
            <Text className={styles.summaryLabel}>接诊中</Text>
          </View>
          <View className={styles.summaryDivider} />
          <View className={styles.summaryItem}>
            <Text className={styles.summaryNumber}>{stats.completed}</Text>
            <Text className={styles.summaryLabel}>已完成</Text>
          </View>
        </View>
      </View>

      <View className={styles.tabs}>
        {tabs.map((tab) => (
          <View
            key={tab.value}
            className={classnames(styles.tabItem, activeTab === tab.value && styles.active)}
            onClick={() => setActiveTab(tab.value)}
          >
            <Text className={styles.tabText}>{tab.label}</Text>
            {tab.count > 0 && <Text className={styles.tabBadge}>{tab.count}</Text>}
          </View>
        ))}
      </View>

      <View className={styles.list}>
        {filteredCustomers.length > 0 ? (
          filteredCustomers.map(renderCardWithActions)
        ) : (
          <View className={styles.empty}>
            <Text className={styles.emptyIcon}>{emptyContent.icon}</Text>
            <Text className={styles.emptyText}>{emptyContent.text}</Text>
            <Text className={styles.emptyDesc}>{emptyContent.desc}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default ReceptionPage;
