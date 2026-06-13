import React, { useState } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { userData } from '@/data/user';
import styles from './index.module.scss';

const SoulBoard: React.FC = () => {
  const [boardItems, setBoardItems] = useState(userData.soulBoardItems);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const handleAddItem = () => {
    Taro.showActionSheet({
      itemList: ['添加文字', '添加图片', '添加贴纸'],
      success: (res) => {
        const newId = Date.now().toString();
        const newItem = {
          id: newId,
          type: ['text', 'image', 'sticker'][res.tapIndex] as 'text' | 'image' | 'sticker',
          content: res.tapIndex === 0 ? '双击编辑文字' : 
                   res.tapIndex === 1 ? 'https://picsum.photos/seed/' + newId + '/200/200' : '✨',
          x: 50 + Math.random() * 200,
          y: 50 + Math.random() * 300,
          rotate: (Math.random() - 0.5) * 20,
          scale: 0.8 + Math.random() * 0.4
        };
        setBoardItems([...boardItems, newItem]);
        Taro.showToast({ title: '已添加', icon: 'success' });
      }
    });
  };

  const handleDeleteItem = (id: string) => {
    setBoardItems(boardItems.filter(item => item.id !== id));
    setSelectedItem(null);
    Taro.showToast({ title: '已删除', icon: 'none' });
  };

  const handleItemClick = (id: string) => {
    if (isEditing) {
      setSelectedItem(selectedItem === id ? null : id);
    }
  };

  const handleTextEdit = (id: string, newContent: string) => {
    setBoardItems(boardItems.map(item => 
      item.id === id ? { ...item, content: newContent } : item
    ));
  };

  return (
    <View className={styles.container}>
      <View className={styles.noiseOverlay} />
      
      <View className={styles.header}>
        <Text className={styles.title}>灵魂板</Text>
        <Text className={styles.subtitle}>自由拼贴你的内心世界</Text>
      </View>

      <View className={styles.userInfo}>
        <View className={styles.avatar}>
          <Text className={styles.avatarIcon}>👤</Text>
        </View>
        <View className={styles.userDetails}>
          <Text className={styles.nickname}>{userData.nickname}</Text>
          <View className={styles.userTags}>
            {userData.tags.map((tag, index) => (
              <Text key={index} className={styles.userTag}>{tag}</Text>
            ))}
          </View>
        </View>
      </View>

      <View className={styles.toolbar}>
        <View 
          className={`${styles.toolButton} ${isEditing ? styles.active : ''}`}
          onClick={() => setIsEditing(!isEditing)}
        >
          <Text className={styles.toolIcon}>{isEditing ? '✓' : '✏️'}</Text>
          <Text className={styles.toolLabel}>{isEditing ? '完成' : '编辑'}</Text>
        </View>
        <View className={styles.toolButton} onClick={handleAddItem}>
          <Text className={styles.toolIcon}>➕</Text>
          <Text className={styles.toolLabel}>添加</Text>
        </View>
      </View>

      <View className={styles.boardContainer}>
        <View className={styles.board}>
          {boardItems.map(item => (
            <View
              key={item.id}
              className={`${styles.boardItem} ${styles[item.type]} ${selectedItem === item.id ? styles.selected : ''}`}
              style={{
                left: item.x,
                top: item.y,
                transform: `rotate(${item.rotate}deg) scale(${item.scale})`,
              }}
              onClick={() => handleItemClick(item.id)}
            >
              {item.type === 'text' && (
                <Text className={styles.textContent} onDoubleTap={() => {
                  Taro.showModal({
                    title: '编辑文字',
                    editable: true,
                    placeholderText: '输入文字',
                    success: (res) => {
                      if (res.content) {
                        handleTextEdit(item.id, res.content);
                      }
                    }
                  });
                }}>
                  {item.content}
                </Text>
              )}
              {item.type === 'image' && (
                <Image src={item.content} mode="aspectFill" className={styles.imageContent} />
              )}
              {item.type === 'sticker' && (
                <Text className={styles.stickerContent}>{item.content}</Text>
              )}
              
              {isEditing && selectedItem === item.id && (
                <View className={styles.deleteButton} onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteItem(item.id);
                }}>
                  <Text className={styles.deleteIcon}>✕</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </View>

      {boardItems.length === 0 && (
        <View className={styles.emptyBoard}>
          <Text className={styles.emptyIcon}>🎨</Text>
          <Text className={styles.emptyText}>点击「添加」开始创作你的灵魂板</Text>
          <Text className={styles.emptyHint}>自由拖拽、旋转、缩放元素</Text>
        </View>
      )}

      <View className={styles.footer}>
        <Text className={styles.footerText}>Your soul, your rules</Text>
      </View>
    </View>
  );
};

export default SoulBoard;
