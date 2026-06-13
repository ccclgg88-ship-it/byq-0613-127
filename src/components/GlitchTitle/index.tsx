import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface GlitchTitleProps {
  text: string;
  className?: string;
}

const GlitchTitle: React.FC<GlitchTitleProps> = ({ text, className }) => {
  return (
    <View className={`${styles.glitchTitle} ${className || ''}`}>
      <Text className={styles.mainText}>{text}</Text>
      <Text className={styles.glitchLayer1}>{text}</Text>
      <Text className={styles.glitchLayer2}>{text}</Text>
    </View>
  );
};

export default GlitchTitle;
