import React, { useState, useEffect } from 'react';
import { View, Text, Image, Navigator } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';

const Index: React.FC = () => {
  const [glitchActive, setGlitchActive] = useState(true);
  const [currentTime, setCurrentTime] = useState('');
  const [isNightMode, setIsNightMode] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
      setIsNightMode(now.getHours() >= 23 || now.getHours() < 6);
    };
    
    updateTime();
    const timer = setInterval(updateTime, 1000);
    
    setTimeout(() => {
      setGlitchActive(false);
    }, 2000);
    
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { id: 'blackmarket', label: '珍稀黑市', icon: '📦', path: '/pages/blackmarket/index' },
    { id: 'inspiration', label: '灵感圣地', icon: '✨', path: '/pages/inspiration/index' },
    { id: 'soulboard', label: '灵魂板', icon: '🎨', path: '/pages/soulboard/index' },
    { id: '接头', label: '接头', icon: '🤝', path: '/pages/meeting/index' },
  ];

  return (
    <View className={`${styles.container} ${isNightMode ? styles.nightMode : ''}`}>
      <View className={styles.noiseOverlay} />
      
      <View className={styles.header}>
        <Text className={styles.time}>{currentTime}</Text>
        {isNightMode && (
          <Text className={styles.nightIndicator}>· 深夜模式 ·</Text>
        )}
      </View>

      <View className={styles.logoSection}>
        <Text 
          className={`${styles.logo} ${glitchActive ? styles.glitch : ''}`}
          data-text="异格"
        >
          异格
        </Text>
        <Text className={styles.subtitle}>
          <Text className={styles.subtitleLine}>Underground Gallery</Text>
          <Text className={styles.subtitleLine}>地下美术馆</Text>
        </Text>
      </View>

      <View className={styles.description}>
        <Text className={styles.descText}>
          这里没有规则，只有自由表达
        </Text>
        <Text className={styles.descText}>
          捡起灵感，交换故事
        </Text>
      </View>

      <View className={styles.navGrid}>
        {navItems.map((item, index) => (
          <Navigator
            key={item.id}
            url={item.path}
            className={`${styles.navCard} ${styles[`rotate${index % 4}`]}`}
            hoverClass={styles.navCardHover}
          >
            <Text className={styles.navIcon}>{item.icon}</Text>
            <Text className={styles.navLabel}>{item.label}</Text>
            <View className={styles.navGlow} />
          </Navigator>
        ))}
      </View>

      <View className={styles.surpriseSection}>
        <View className={styles.surpriseBox}>
          <Text className={styles.surpriseTitle}>今日未知</Text>
          <Text className={styles.surpriseHint}>点击探索隐藏彩蛋</Text>
          <View className={styles.surpriseButton} onClick={() => {
            Taro.showModal({
              title: '🎲 神秘惊喜',
              content: isNightMode 
                ? '深夜专属聊天室已开启，快来接头！'
                : '白天的惊喜需要等到夜晚才能解锁...',
              showCancel: false,
              confirmText: '知道了'
            });
          }}>
            <Text className={styles.surpriseButtonText}>?</Text>
          </View>
        </View>
      </View>

      <View className={styles.footer}>
        <Text className={styles.footerText}>No ads · No points · No rules</Text>
        <Text className={styles.footerVersion}>v0.1.0</Text>
      </View>
    </View>
  );
};

export default Index;
