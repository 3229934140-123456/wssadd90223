import React, { useState } from 'react';
import { View, Text, Image, ScrollView, Button, Textarea } from '@tarojs/components';
import Taro, { useRouter, useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import { useAppStore } from '@/store/useAppStore';
import { mockDoctors } from '@/data/doctor';
import type { Doctor } from '@/types';
import styles from './index.module.scss';

const ReferralPage: React.FC = () => {
  const router = useRouter();
  const customerId = router.params.id as string;
  const { customers, vibration, setConsultantStatus } = useAppStore();

  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [referralReason, setReferralReason] = useState('');

  const customer = customers.find((c) => c.id === customerId);

  useDidShow(() => {
    console.log('[ReferralPage] 页面显示，顾客ID:', customerId);
  });

  const handleSubmit = () => {
    if (!selectedDoctor) {
      Taro.showToast({
        title: '请选择转诊医生',
        icon: 'none',
        duration: 1500
      });
      return;
    }

    vibration([100, 50, 100]);

    const { addReferral } = useAppStore.getState();
    addReferral(customerId, selectedDoctor, referralReason);

    setConsultantStatus('accompany');

    Taro.showToast({
      title: '转诊已提交',
      icon: 'success',
      duration: 1500
    });

    setTimeout(() => {
      Taro.navigateBack();
    }, 1000);

    const doctor = mockDoctors.find((d) => d.id === selectedDoctor);
    console.log('[ReferralPage] 提交转诊:', {
      customerId,
      customerName: customer?.name,
      doctorId: selectedDoctor,
      doctorName: doctor?.name,
      reason: referralReason
    });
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
          onError={(e) => console.error('[ReferralPage] 头像加载失败:', e)}
        />
        <View className={styles.info}>
          <View className={styles.nameRow}>
            <Text className={styles.name}>{customer.name}</Text>
            <Text style={{ fontSize: 24, color: '#86909c' }}>
              {customer.queueNumber}号
            </Text>
          </View>
          <Text className={styles.project}>{customer.project}</Text>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>选择转诊医生</Text>
        <View className={styles.doctorList}>
          {mockDoctors.map((doctor: Doctor) => (
            <View
              key={doctor.id}
              className={classnames(
                styles.doctorItem,
                selectedDoctor === doctor.id && styles.selected
              )}
              onClick={() => setSelectedDoctor(doctor.id)}
            >
              <View className={styles.doctorAvatar}>
                <Text>👨‍⚕️</Text>
              </View>
              <View className={styles.doctorInfo}>
                <Text className={styles.doctorName}>{doctor.name}</Text>
                <Text className={styles.doctorTitle}>
                  {doctor.title} · {doctor.department}
                </Text>
                <Text className={styles.doctorSpecialty}>擅长：{doctor.specialty}</Text>
              </View>
              {selectedDoctor === doctor.id ? (
                <View className={styles.checkIcon}>
                  <Text>✓</Text>
                </View>
              ) : (
                <View className={styles.uncheckIcon} />
              )}
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>转诊原因</Text>
        <Text className={styles.textareaLabel}>请简要说明转诊原因（选填）</Text>
        <Textarea
          className={styles.textarea}
          placeholder='例如：需要医生面诊确认手术方案、顾客有特殊情况需要医生评估等'
          value={referralReason}
          onInput={(e) => setReferralReason(e.detail.value)}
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
          className={classnames(styles.btn, styles.primary, !selectedDoctor && styles.disabled)}
          onClick={handleSubmit}
        >
          提交转诊
        </Button>
      </View>
    </ScrollView>
  );
};

export default ReferralPage;
