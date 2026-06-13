import React, { useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import type { Inspiration } from '@/types';
import styles from './index.module.scss';

interface InspirationCardProps {
  inspiration: Inspiration;
  onPick?: () => void;
  isPicked?: boolean;
}

const InspirationCard: React.FC<InspirationCardProps> = ({ inspiration, onPick, isPicked }) => {
  const [isHovered, setIsHovered] = useState(false);

  const typeLabels: Record<string, string> = {
    poem: '诗',
    photo: '影',
    lyric: '歌',
    quote: '句'
  };

  return (
    <View 
      className={`${styles.inspirationCard} ${isHovered ? styles.hovered : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <View className={styles.typeBadge}>{typeLabels[inspiration.type]}</View>
      
      {inspiration.image && (
        <View className={styles.imageContainer}>
          <Image src={inspiration.image} mode="aspectFill" className={styles.image} />
        </View>
      )}
      
      <View className={styles.content}>
        <Text className={styles.text}>{inspiration.content}</Text>
        {inspiration.author && (
          <Text className={styles.author}>—— {inspiration.author}</Text>
        )}
      </View>
      
      <View className={styles.footer}>
        <View className={styles.tags}>
          {inspiration.tags.map((tag, index) => (
            <Text key={index} className={styles.tag}>{tag}</Text>
          ))}
        </View>
        
        <View className={`${styles.pickButton} ${isPicked ? styles.picked : ''}`} onClick={onPick}>
          <Text className={styles.pickIcon}>{isPicked ? '✓' : '拾'}</Text>
          <Text className={styles.pickText}>{isPicked ? '已捡' : '捡起'}</Text>
          <Text className={styles.pickCount}>{inspiration.pickedCount}</Text>
        </View>
      </View>
    </View>
  );
};

export default InspirationCard;
