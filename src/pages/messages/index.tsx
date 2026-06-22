import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import { useAppStore } from '@/store/useAppStore';
import type { Message, MessageType } from '@/types';
import MessageItem from '@/components/MessageItem';
import styles from './index.module.scss';

type TabType = 'all' | MessageType;

const MessagesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const { messages, markMessageRead, markAllMessagesRead, vibration } = useAppStore();

  useDidShow(() => {
    console.log('[MessagesPage] 页面显示');
    const unreadCalls = messages.filter((m) => m.type === 'call' && !m.read);
    if (unreadCalls.length > 0) {
      vibration([200, 100, 200, 100, 200]);
    }
  });

  const onPullDownRefresh = useCallback(() => {
    console.log('[MessagesPage] 下拉刷新');
    setTimeout(() => {
      Taro.stopPullDownRefresh();
      Taro.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1000
      });
    }, 800);
  }, []);

  const filteredMessages = messages.filter((m) => {
    if (activeTab === 'all') return true;
    return m.type === activeTab;
  });

  const unreadCount = messages.filter((m) => !m.read).length;
  const unreadByType = {
    call: messages.filter((m) => m.type === 'call' && !m.read).length,
    system: messages.filter((m) => m.type === 'system' && !m.read).length,
    referral: messages.filter((m) => m.type === 'referral' && !m.read).length
  };

  const latestUnreadCall = messages.find((m) => m.type === 'call' && !m.read);

  const handleMessageClick = (message: Message) => {
    if (!message.read) {
      markMessageRead(message.id);
    }
    if (message.customerId) {
      Taro.navigateTo({
        url: `/pages/customer-detail/index?id=${message.customerId}`
      });
    }
  };

  const handleMarkAllRead = () => {
    if (unreadCount === 0) {
      Taro.showToast({
        title: '暂无未读消息',
        icon: 'none',
        duration: 1500
      });
      return;
    }
    Taro.showModal({
      title: '确认操作',
      content: `确定将所有 ${unreadCount} 条未读消息标记为已读吗？`,
      success: (res) => {
        if (res.confirm) {
          markAllMessagesRead();
          Taro.showToast({
            title: '已全部标记为已读',
            icon: 'success',
            duration: 1500
          });
          console.log('[MessagesPage] 一键全部已读');
        }
      }
    });
  };

  const handleAcceptCall = (message: Message) => {
    vibration([100, 50, 100]);
    markMessageRead(message.id);
    if (message.customerId) {
      Taro.navigateTo({
        url: `/pages/customer-detail/index?id=${message.customerId}`
      });
    }
  };

  const tabs: Array<{ value: TabType; label: string; unread: number }> = [
    { value: 'all', label: '全部', unread: unreadCount },
    { value: 'call', label: '叫号提醒', unread: unreadByType.call },
    { value: 'system', label: '系统通知', unread: unreadByType.system },
    { value: 'referral', label: '转诊消息', unread: unreadByType.referral }
  ];

  const getEmptyContent = () => {
    switch (activeTab) {
      case 'call':
        return { icon: '🔕', text: '暂无叫号提醒', desc: '有新的叫号时会在这里显示' };
      case 'system':
        return { icon: '📢', text: '暂无系统通知', desc: '系统通知会在这里显示' };
      case 'referral':
        return { icon: '👨‍⚕️', text: '暂无转诊消息', desc: '转诊相关消息会在这里显示' };
      default:
        return { icon: '📭', text: '暂无消息', desc: '有新消息时会在这里显示' };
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
      <View className={styles.header}>
        <Text className={styles.headerTitle}>消息中心</Text>
        <Button className={styles.readAllBtn} onClick={handleMarkAllRead}>
          全部已读
        </Button>
      </View>

      {latestUnreadCall && (
        <View className={styles.callAlert}>
          <View className={styles.callAlertHeader}>
            <Text className={styles.callAlertIcon}>🔔</Text>
            <Text className={styles.callAlertTitle}>新的叫号提醒</Text>
          </View>
          <Text className={styles.callAlertContent}>{latestUnreadCall.content}</Text>
          <Button
            className={styles.callAlertBtn}
            onClick={() => handleAcceptCall(latestUnreadCall)}
          >
            立即接诊
          </Button>
        </View>
      )}

      <View className={styles.tabs}>
        {tabs.map((tab) => (
          <View
            key={tab.value}
            className={classnames(styles.tabItem, activeTab === tab.value && styles.active)}
            onClick={() => setActiveTab(tab.value)}
          >
            <Text className={styles.tabText}>{tab.label}</Text>
            {tab.unread > 0 && <View className={styles.tabDot} />}
          </View>
        ))}
      </View>

      <View className={styles.list}>
        {filteredMessages.length > 0 ? (
          filteredMessages.map((message) => (
            <MessageItem
              key={message.id}
              message={message}
              onClick={() => handleMessageClick(message)}
            />
          ))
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

export default MessagesPage;
