import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';

const Meeting: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('');

  const strangeTags = [
    '#失眠炼金术',
    '#深夜诗人',
    '#复古收藏家',
    '#旧物爱好者',
    '#胶片摄影',
    '#独立音乐',
    '#手作匠人',
    '#城市漫游者',
    '#文字涂鸦',
    '#梦境记录员',
    '#咖啡哲学',
    '#流浪书店',
  ];

  const chatRooms = [
    { id: '1', name: '失眠者联盟', participants: 23, tags: ['#失眠炼金术', '#深夜诗人'], isActive: true },
    { id: '2', name: '复古时光机', participants: 15, tags: ['#复古收藏家', '#旧物爱好者'], isActive: true },
    { id: '3', name: '胶片暗房', participants: 8, tags: ['#胶片摄影'], isActive: false },
    { id: '4', name: '独立音乐电台', participants: 31, tags: ['#独立音乐'], isActive: true },
    { id: '5', name: '手作工坊', participants: 12, tags: ['#手作匠人'], isActive: false },
    { id: '6', name: '城市漫游指南', participants: 19, tags: ['#城市漫游者'], isActive: true },
  ];

  const filteredRooms = selectedTag 
    ? chatRooms.filter(room => room.tags.includes(selectedTag))
    : chatRooms;

  const handleTagClick = (tag: string) => {
    setSelectedTag(selectedTag === tag ? '' : tag);
  };

  const handleRoomClick = (room: typeof chatRooms[0]) => {
    Taro.showModal({
      title: room.name,
      content: `参与者: ${room.participants}人\n\n标签: ${room.tags.join(' ')}\n状态: ${room.isActive ? '活跃' : '安静'}`,
      confirmText: room.isActive ? '加入接头' : '留言',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({
            title: room.isActive ? '已加入接头' : '留言已发送',
            icon: 'success'
          });
        }
      }
    });
  };

  return (
    <ScrollView className={styles.container} scrollY>
      <View className={styles.noiseOverlay} />
      
      <View className={styles.header}>
        <Text className={styles.title}>接头</Text>
        <Text className={styles.subtitle}>通过奇怪标签找到同好</Text>
      </View>

      <View className={styles.tagSection}>
        <Text className={styles.tagTitle}>奇怪标签</Text>
        <View className={styles.tagList}>
          {strangeTags.map((tag, index) => (
            <View
              key={tag}
              className={`${styles.tagItem} ${selectedTag === tag ? styles.active : ''} ${styles[`tagRotate${index % 5}`]}`}
              onClick={() => handleTagClick(tag)}
            >
              <Text className={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.roomSection}>
        <Text className={styles.roomTitle}>接头地点</Text>
        <View className={styles.roomList}>
          {filteredRooms.map((room, index) => (
            <View
              key={room.id}
              className={`${styles.roomCard} ${styles[`roomRotate${index % 4}`]}`}
              onClick={() => handleRoomClick(room)}
            >
              <View className={styles.roomHeader}>
                <Text className={styles.roomName}>{room.name}</Text>
                <View className={`${styles.status} ${room.isActive ? styles.active : styles.inactive}`}>
                  <Text className={styles.statusDot} />
                  <Text className={styles.statusText}>{room.isActive ? '活跃' : '安静'}</Text>
                </View>
              </View>
              <View className={styles.roomParticipants}>
                <Text className={styles.participantsIcon}>👥</Text>
                <Text className={styles.participantsCount}>{room.participants} 人在接头</Text>
              </View>
              <View className={styles.roomTags}>
                {room.tags.map((tag, i) => (
                  <Text key={i} className={styles.roomTag}>{tag}</Text>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.noReadReceipt}>
        <Text className={styles.noReceiptIcon}>🔒</Text>
        <Text className={styles.noReceiptText}>没有已读回执，自由交流</Text>
      </View>

      <View className={styles.footer}>
        <Text className={styles.footerText}>No read receipts · No pressure</Text>
      </View>
    </ScrollView>
  );
};

export default Meeting;
