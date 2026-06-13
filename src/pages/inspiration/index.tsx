import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import InspirationCard from '@/components/InspirationCard';
import { inspirations } from '@/data/inspirations';
import styles from './index.module.scss';

const Inspiration: React.FC = () => {
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState<string>('');
  
  const allTags = [...new Set(inspirations.flatMap(i => i.tags))];
  
  const filteredInspirations = currentTag 
    ? inspirations.filter(i => i.tags.includes(currentTag))
    : inspirations;

  const handlePick = (id: string) => {
    if (pickedIds.includes(id)) {
      setPickedIds(pickedIds.filter(pid => pid !== id));
      Taro.showToast({
        title: '已放回',
        icon: 'none'
      });
    } else {
      setPickedIds([...pickedIds, id]);
      Taro.showToast({
        title: '已捡起',
        icon: 'success'
      });
    }
  };

  const getRandomInspiration = () => {
    const randomIndex = Math.floor(Math.random() * inspirations.length);
    const randomItem = inspirations[randomIndex];
    Taro.showModal({
      title: '✨ 随机灵感',
      content: randomItem.content + (randomItem.author ? `\n\n—— ${randomItem.author}` : ''),
      showCancel: false,
      confirmText: '捡起'
    });
  };

  return (
    <ScrollView className={styles.container} scrollY>
      <View className={styles.noiseOverlay} />
      
      <View className={styles.header}>
        <Text className={styles.title}>灵感圣地</Text>
        <Text className={styles.subtitle}>捡起散落的灵魂碎片</Text>
      </View>

      <View className={styles.randomButton} onClick={getRandomInspiration}>
        <Text className={styles.randomIcon}>🎲</Text>
        <Text className={styles.randomText}>随机灵感</Text>
      </View>

      <View className={styles.tagCloud}>
        <View 
          className={`${styles.tagItem} ${!currentTag ? styles.active : ''}`}
          onClick={() => setCurrentTag('')}
        >
          <Text className={styles.tagText}>全部</Text>
        </View>
        {allTags.map((tag, index) => (
          <View 
            key={tag}
            className={`${styles.tagItem} ${currentTag === tag ? styles.active : ''} ${styles[`tagRotate${index % 4}`]}`}
            onClick={() => setCurrentTag(currentTag === tag ? '' : tag)}
          >
            <Text className={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      <View className={styles.inspirationList}>
        {filteredInspirations.map((inspiration, index) => (
          <View 
            key={inspiration.id} 
            className={`${styles.listItem} ${styles[`itemRotate${index % 4}`]}`}
          >
            <InspirationCard 
              inspiration={inspiration}
              isPicked={pickedIds.includes(inspiration.id)}
              onPick={() => handlePick(inspiration.id)}
            />
          </View>
        ))}
      </View>

      <View className={styles.pickedCounter}>
        <Text className={styles.counterText}>已捡起 {pickedIds.length} 片灵感</Text>
      </View>

      <View className={styles.footer}>
        <Text className={styles.footerText}>No likes · Just pick up</Text>
      </View>
    </ScrollView>
  );
};

export default Inspiration;
