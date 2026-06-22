import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, Button, Textarea, Input } from '@tarojs/components';
import Taro, { useRouter, useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import { useAppStore } from '@/store/useAppStore';
import StatusBadge from '@/components/StatusBadge';
import { formatTime, calculateDuration } from '@/utils';
import type { NoteSource, ReferralStatus } from '@/types';
import dayjs from 'dayjs';
import styles from './index.module.scss';

const sourceMap: Record<NoteSource, { label: string; color: string; icon: string }> = {
  receptionist: { label: '前台', color: '#7b61ff', icon: '🏢' },
  consultant: { label: '咨询师', color: '#2d7ff9', icon: '👩‍💼' },
  doctor: { label: '医生', color: '#00b42a', icon: '👨‍⚕️' }
};

const referralStatusMap: Record<ReferralStatus, { label: string; color: string }> = {
  pending: { label: '待面诊', color: '#ff7d00' },
  ongoing: { label: '面诊中', color: '#2d7ff9' },
  done: { label: '已完成', color: '#00b42a' }
};

const CustomerDetailPage: React.FC = () => {
  const router = useRouter();
  const customerId = router.params.id as string;
  const { customers, updateCustomer, vibration, addNote, currentConsultant } = useAppStore();

  const [customer, setCustomer] = useState(customers.find((c) => c.id === customerId));
  const [isEditing, setIsEditing] = useState(false);
  const [preliminaryPlan, setPreliminaryPlan] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [noteContent, setNoteContent] = useState('');

  useEffect(() => {
    const found = customers.find((c) => c.id === customerId);
    setCustomer(found);
    if (found) {
      setPreliminaryPlan(found.preliminaryPlan || '');
      setBudgetRange(found.budgetRange || '');
      setNextStep(found.nextStep || '');
    }
  }, [customerId, customers]);

  useDidShow(() => {
    console.log('[CustomerDetailPage] 页面显示，顾客ID:', customerId);
  });

  if (!customer) {
    return (
      <View className={styles.page}>
        <View style={{ padding: 80, textAlign: 'center' }}>
          <Text>顾客不存在</Text>
        </View>
      </View>
    );
  }

  const handleSaveRecord = () => {
    vibration(100);
    updateCustomer(customerId, {
      preliminaryPlan,
      budgetRange,
      nextStep
    });
    setIsEditing(false);
    Taro.showToast({
      title: '保存成功',
      icon: 'success',
      duration: 1500
    });
    console.log('[CustomerDetailPage] 保存接诊记录:', { preliminaryPlan, budgetRange, nextStep });
  };

  const handleReferral = () => {
    vibration(100);
    Taro.navigateTo({
      url: `/pages/referral/index?id=${customerId}`
    });
  };

  const handleCheckout = () => {
    vibration(100);
    Taro.navigateTo({
      url: `/pages/checkout/index?id=${customerId}`
    });
  };

  const handleStartReception = () => {
    vibration([100, 50, 100]);
    updateCustomer(customerId, {
      status: 'reception',
      receptionStartTime: dayjs().format('YYYY-MM-DD HH:mm:ss')
    });
    Taro.showToast({
      title: '已开始接诊',
      icon: 'success',
      duration: 1500
    });
  };

  const handleAddNote = () => {
    if (!noteContent.trim()) {
      Taro.showToast({
        title: '请输入备注内容',
        icon: 'none',
        duration: 1500
      });
      return;
    }

    vibration(100);
    addNote(customerId, 'consultant', currentConsultant.name, noteContent.trim());
    setNoteContent('');
    setShowNoteInput(false);
    Taro.showToast({
      title: '备注已添加',
      icon: 'success',
      duration: 1500
    });
  };

  const sortedNotes = [...(customer.notes || [])].sort(
    (a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime()
  );

  const sortedReferrals = [...(customer.referralRecords || [])].sort(
    (a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime()
  );

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.headerCard}>
        <View className={styles.profile}>
          <Image
            className={styles.avatar}
            src={customer.avatar}
            mode='aspectFill'
            onError={(e) => console.error('[CustomerDetailPage] 头像加载失败:', e)}
          />
          <View className={styles.profileInfo}>
            <View className={styles.nameRow}>
              <Text className={styles.name}>{customer.name}</Text>
              <View className={styles.badges}>
                {customer.isNew && <StatusBadge type='new' />}
                {customer.hasPhoto && <StatusBadge type='photo' />}
              </View>
            </View>
            <Text className={styles.meta}>
              {customer.gender === 'female' ? '女' : '男'} · {customer.age}岁 · {customer.phone}
            </Text>
            <Text className={styles.queueNo}>排队号：{customer.queueNumber}号</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionIcon}>📋</Text>
          <Text className={styles.sectionTitle}>预约信息</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>预约项目</Text>
          <Text className={styles.infoValue}>{customer.project}</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>来源渠道</Text>
          <Text className={styles.infoValue}>{customer.source}</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>预约时间</Text>
          <Text className={styles.infoValue}>{formatTime(customer.appointmentTime)}</Text>
        </View>
        {customer.arrivalTime && (
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>到店时间</Text>
            <Text className={styles.infoValue}>{formatTime(customer.arrivalTime)}</Text>
          </View>
        )}
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>当前状态</Text>
          <View>
            <StatusBadge type={customer.status} size='medium' />
          </View>
        </View>
        {customer.receptionStartTime && (
          <View className={styles.timeInfo}>
            <View className={styles.timeItem}>
              <Text className={styles.timeLabel}>接诊开始</Text>
              <Text className={styles.timeValue}>{formatTime(customer.receptionStartTime)}</Text>
            </View>
            {customer.receptionEndTime ? (
              <View className={styles.timeItem}>
                <Text className={styles.timeLabel}>接诊结束</Text>
                <Text className={styles.timeValue}>{formatTime(customer.receptionEndTime)}</Text>
              </View>
            ) : (
              <View className={styles.timeItem}>
                <Text className={styles.timeLabel}>接诊时长</Text>
                <Text className={styles.timeValue}>
                  {calculateDuration(customer.receptionStartTime)}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>

      {customer.contraindications && customer.contraindications.length > 0 && (
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionIcon}>⚠️</Text>
            <Text className={styles.sectionTitle}>禁忌提醒</Text>
          </View>
          <View className={styles.warningBox}>
            <View className={styles.warningTitle}>
              <Text className={styles.warningIcon}>❗</Text>
              <Text className={styles.warningText}>请特别注意以下禁忌情况</Text>
            </View>
            <View className={styles.warningList}>
              {customer.contraindications.map((item, index) => (
                <Text key={index} className={styles.warningTag}>
                  {item}
                </Text>
              ))}
            </View>
          </View>
        </View>
      )}

      {sortedReferrals.length > 0 && (
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionIcon}>👨‍⚕️</Text>
            <Text className={styles.sectionTitle}>转诊记录</Text>
          </View>
          <View className={styles.referralList}>
            {sortedReferrals.map((referral) => (
              <View key={referral.id} className={styles.referralItem}>
                <View className={styles.referralHeader}>
                  <View className={styles.referralDoctor}>
                    <Text className={styles.referralDoctorName}>{referral.doctorName}</Text>
                    <Text className={styles.referralDoctorTitle}>{referral.doctorTitle}</Text>
                  </View>
                  <View
                    className={styles.referralStatus}
                    style={{ backgroundColor: `${referralStatusMap[referral.status].color}15` }}
                  >
                    <Text style={{ color: referralStatusMap[referral.status].color }}>
                      {referralStatusMap[referral.status].label}
                    </Text>
                  </View>
                </View>
                {referral.reason && (
                  <Text className={styles.referralReason}>转诊原因：{referral.reason}</Text>
                )}
                <View className={styles.referralFooter}>
                  <Text className={styles.referralTime}>
                    提交时间：{formatTime(referral.createTime)}
                  </Text>
                  <Text className={styles.referralConsultant}>
                    {referral.consultantName}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionIcon}>💬</Text>
          <Text className={styles.sectionTitle}>接诊记录</Text>
          {customer.status === 'reception' && (
            <Button className={styles.editBtn} onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? '取消' : '编辑'}
            </Button>
          )}
        </View>

        {isEditing ? (
          <View>
            <View className={styles.inputRow}>
              <Text className={styles.inputLabel}>初步方案</Text>
              <Textarea
                className={styles.textarea}
                placeholder='请输入初步诊断方案'
                value={preliminaryPlan}
                onInput={(e) => setPreliminaryPlan(e.detail.value)}
                maxlength={500}
              />
            </View>
            <View className={styles.inputRow}>
              <Text className={styles.inputLabel}>预算区间</Text>
              <Input
                className={styles.input}
                placeholder='例如：1-2万'
                value={budgetRange}
                onInput={(e) => setBudgetRange(e.detail.value)}
              />
            </View>
            <View className={styles.inputRow}>
              <Text className={styles.inputLabel}>下一步动作</Text>
              <Textarea
                className={styles.textarea}
                placeholder='请输入下一步计划'
                value={nextStep}
                onInput={(e) => setNextStep(e.detail.value)}
                maxlength={500}
              />
            </View>
            <Button className={styles.saveBtn} onClick={handleSaveRecord}>
              保存记录
            </Button>
          </View>
        ) : (
          <View>
            <View className={styles.infoRow}>
              <Text className={styles.infoLabel}>初步方案</Text>
              <Text className={styles.infoValue}>
                {preliminaryPlan || '暂无记录'}
              </Text>
            </View>
            <View className={styles.infoRow}>
              <Text className={styles.infoLabel}>预算区间</Text>
              <Text className={styles.infoValue}>{budgetRange || '暂无记录'}</Text>
            </View>
            <View className={styles.infoRow}>
              <Text className={styles.infoLabel}>下一步动作</Text>
              <Text className={styles.infoValue}>{nextStep || '暂无记录'}</Text>
            </View>
          </View>
        )}
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionIcon}>📝</Text>
          <Text className={styles.sectionTitle}>协同备注</Text>
          <Text className={styles.noteCount}>{sortedNotes.length}条</Text>
          <Button
            className={styles.addNoteBtn}
            onClick={() => {
              vibration(50);
              setShowNoteInput(!showNoteInput);
            }}
          >
            新增
          </Button>
        </View>

        {showNoteInput && (
          <View className={styles.noteInputBox}>
            <Textarea
              className={styles.noteTextarea}
              placeholder='请输入备注内容...'
              value={noteContent}
              onInput={(e) => setNoteContent(e.detail.value)}
              maxlength={500}
              autoHeight
            />
            <View className={styles.noteInputActions}>
              <Button
                className={classnames(styles.noteBtn, styles.cancel)}
                onClick={() => {
                  setShowNoteInput(false);
                  setNoteContent('');
                }}
              >
                取消
              </Button>
              <Button
                className={classnames(styles.noteBtn, styles.confirm)}
                onClick={handleAddNote}
              >
                保存
              </Button>
            </View>
          </View>
        )}

        {sortedNotes.length > 0 ? (
          <View className={styles.noteList}>
            {sortedNotes.map((note) => {
              const sourceInfo = sourceMap[note.source];
              return (
                <View key={note.id} className={styles.noteItem}>
                  <View className={styles.noteHeader}>
                    <View
                      className={styles.noteSourceTag}
                      style={{ backgroundColor: `${sourceInfo.color}15` }}
                    >
                      <Text style={{ color: sourceInfo.color }}>{sourceInfo.label}</Text>
                    </View>
                    <Text className={styles.noteSourceName}>{note.sourceName}</Text>
                    <Text className={styles.noteTime}>{formatTime(note.createTime)}</Text>
                  </View>
                  <Text className={styles.noteContent}>{note.content}</Text>
                </View>
              );
            })}
          </View>
        ) : (
          <View className={styles.emptyNotes}>
            <Text className={styles.emptyNotesText}>暂无备注记录</Text>
          </View>
        )}
      </View>

      {customer.checkoutResult && (
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionIcon}>✅</Text>
            <Text className={styles.sectionTitle}>接诊结果</Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>结果</Text>
            <View>
              <StatusBadge type={customer.checkoutResult} size='medium' />
            </View>
          </View>
          {customer.checkoutNote && (
            <View className={styles.infoRow}>
              <Text className={styles.infoLabel}>备注</Text>
              <Text className={styles.infoValue}>{customer.checkoutNote}</Text>
            </View>
          )}
        </View>
      )}

      <View className={styles.bottomBar}>
        {customer.status === 'pending' && (
          <Button className={`${styles.btn} ${styles.primary}`} onClick={handleStartReception}>
            开始接诊
          </Button>
        )}
        {customer.status === 'reception' && (
          <>
            <Button className={`${styles.btn} ${styles.outline}`} onClick={handleReferral}>
              转诊医生
            </Button>
            <Button className={`${styles.btn} ${styles.success}`} onClick={handleCheckout}>
              结束接诊
            </Button>
          </>
        )}
        {customer.status === 'completed' && (
          <Button className={`${styles.btn} ${styles.primary}`} onClick={() => Taro.navigateBack()}>
            返回列表
          </Button>
        )}
      </View>
    </ScrollView>
  );
};

export default CustomerDetailPage;
