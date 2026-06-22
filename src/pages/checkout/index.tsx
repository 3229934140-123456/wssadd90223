import React, { useState } from 'react';
import { View, Text, Image, ScrollView, Button, Textarea } from '@tarojs/components';
import Taro, { useRouter, useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import { useAppStore } from '@/store/useAppStore';
import type { CheckoutResult } from '@/types';
import { calculateDuration, formatTime } from '@/utils';
import dayjs from 'dayjs';
import styles from './index.module.scss';

const lostReasons = [
  '价格太高',
  '需要考虑',
  '改约时间',
  '对方案不满意',
  '选择其他机构',
  '临时有事',
  '其他原因'
];

const CheckoutPage: React.FC = () => {
  const router = useRouter();
  const customerId = router.params.id as string;
  const { customers, updateCustomer, vibration, setConsultantStatus } = useAppStore();

  const [result, setResult] = useState<CheckoutResult | ''>('');
  const [selectedReasons, setSelectedReasons] = useState<string[]>([]);
  const [note, setNote] = useState('');

  const customer = customers.find((c) => c.id === customerId);

  useDidShow(() => {
    console.log('[CheckoutPage] 页面显示，顾客ID:', customerId);
  });

  const toggleReason = (reason: string) => {
    setSelectedReasons((prev) =>
      prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]
    );
  };

  const handleSubmit = () => {
    if (!result) {
      Taro.showToast({
        title: '请选择接诊结果',
        icon: 'none',
        duration: 1500
      });
      return;
    }

    if (result === 'lost' && selectedReasons.length === 0 && !note) {
      Taro.showToast({
        title: '请选择流失原因或填写备注',
        icon: 'none',
        duration: 1500
      });
      return;
    }

    vibration([100, 50, 100]);

    const checkoutNote = result === 'lost'
      ? `${selectedReasons.join('、')}${note ? `。${note}` : ''}`
      : note;

    updateCustomer(customerId, {
      status: 'completed',
      checkoutResult: result,
      checkoutNote,
      receptionEndTime: dayjs().format('YYYY-MM-DD HH:mm:ss')
    });

    setConsultantStatus('available');

    const resultText = { deal: '成交', follow: '待跟进', lost: '流失' }[result];

    Taro.showModal({
      title: '提交成功',
      content: `接诊已结束，结果：${resultText}`,
      showCancel: false,
      success: () => {
        Taro.navigateBack();
      }
    });

    console.log('[CheckoutPage] 提交结单:', {
      customerId,
      customerName: customer?.name,
      result,
      reasons: selectedReasons,
      note
    });
  };

  const getSubmitBtnStyle = () => {
    switch (result) {
      case 'deal':
        return styles.success;
      case 'follow':
        return styles.warning;
      case 'lost':
        return styles.danger;
      default:
        return styles.primary;
    }
  };

  if (!customer) {
    return (
      <View className={styles.page}>
        <View style={{ padding: 80, textAlign: 'center' }}>
          <Text>顾客不存在</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.customerInfo}>
        <Image
          className={styles.avatar}
          src={customer.avatar}
          mode='aspectFill'
          onError={(e) => console.error('[CheckoutPage] 头像加载失败:', e)}
        />
        <View className={styles.info}>
          <View className={styles.nameRow}>
            <Text className={styles.name}>{customer.name}</Text>
            <Text style={{ fontSize: 24, color: '#86909c' }}>
              {customer.queueNumber}号
            </Text>
          </View>
          <Text className={styles.project}>{customer.project}</Text>
          {customer.receptionStartTime && (
            <View className={styles.timeInfo}>
              <View className={styles.timeItem}>
                <Text className={styles.timeLabel}>接诊开始</Text>
                <Text className={styles.timeValue}>{formatTime(customer.receptionStartTime)}</Text>
              </View>
              <View className={styles.timeItem}>
                <Text className={styles.timeLabel}>接诊时长</Text>
                <Text className={styles.timeValue}>
                  {calculateDuration(customer.receptionStartTime)}
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>选择接诊结果</Text>
        <View className={styles.resultOptions}>
          <View
            className={classnames(styles.resultOption, styles.deal, result === 'deal' && styles.selected)}
            onClick={() => setResult('deal')}
          >
            <Text className={styles.resultIcon}>💰</Text>
            <Text className={styles.resultLabel}>成交</Text>
          </View>
          <View
            className={classnames(styles.resultOption, styles.follow, result === 'follow' && styles.selected)}
            onClick={() => setResult('follow')}
          >
            <Text className={styles.resultIcon}>📞</Text>
            <Text className={styles.resultLabel}>待跟进</Text>
          </View>
          <View
            className={classnames(styles.resultOption, styles.lost, result === 'lost' && styles.selected)}
            onClick={() => setResult('lost')}
          >
            <Text className={styles.resultIcon}>❌</Text>
            <Text className={styles.resultLabel}>流失</Text>
          </View>
        </View>

        {result === 'lost' && (
          <>
            <Text className={styles.textareaLabel}>请选择流失原因（可多选）</Text>
            <View className={styles.lostReasons}>
              {lostReasons.map((reason) => (
                <View
                  key={reason}
                  className={classnames(
                    styles.reasonTag,
                    selectedReasons.includes(reason) && styles.selected
                  )}
                  onClick={() => toggleReason(reason)}
                >
                  {reason}
                </View>
              ))}
            </View>
          </>
        )}
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>备注说明</Text>
        <Text className={styles.textareaLabel}>
          {result === 'follow' ? '请填写跟进计划（选填）' : '请填写备注说明（选填）'}
        </Text>
        <Textarea
          className={styles.textarea}
          placeholder={
            result === 'follow'
              ? '例如：3天后电话回访，介绍优惠活动'
              : '请输入其他需要说明的内容'
          }
          value={note}
          onInput={(e) => setNote(e.detail.value)}
          maxlength={500}
        />
      </View>

      <View className={styles.bottomBar}>
        <Button
          className={`${styles.btn} ${styles.outline}`}
          onClick={() => Taro.navigateBack()}
        >
          取消
        </Button>
        <Button
          className={classnames(styles.btn, getSubmitBtnStyle(), !result && styles.disabled)}
          onClick={handleSubmit}
        >
          确认提交
        </Button>
      </View>
    </ScrollView>
  );
};

export default CheckoutPage;
