import React, { useState } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import styles from './index.module.scss';

const BlackMarket: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: '全部', icon: '🔮' },
    { id: 'book', label: '书籍', icon: '📚' },
    { id: 'wine', label: '酒水', icon: '🍷' },
    { id: 'vintage', label: '古着', icon: '👔' },
    { id: 'handmade', label: '手作', icon: '✂️' },
  ];

  const filteredProducts = products.filter(product => {
    const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleProductClick = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      Taro.showModal({
        title: product.name,
        content: `${product.description}\n\n卖家: ${product.seller}\n${product.isExchangeOnly ? `交换: ${product.exchangeItem}` : `价格: ¥${product.price}`}`,
        confirmText: product.isExchangeOnly ? '发起交换' : '联系卖家',
        cancelText: '关闭',
        success: (res) => {
          if (res.confirm) {
            Taro.showToast({
              title: product.isExchangeOnly ? '已发送交换请求' : '已发送消息',
              icon: 'success'
            });
          }
        }
      });
    }
  };

  return (
    <ScrollView className={styles.container} scrollY>
      <View className={styles.noiseOverlay} />
      
      <View className={styles.header}>
        <Text className={styles.title}>珍稀黑市</Text>
        <Text className={styles.subtitle}>交换故事，不只是物品</Text>
      </View>

      <View className={styles.searchBox}>
        <Text className={styles.searchIcon}>🔍</Text>
        <input 
          className={styles.searchInput}
          placeholder="搜索稀有物品..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.detail.value)}
        />
      </View>

      <View className={styles.categoryTabs}>
        {categories.map((cat, index) => (
          <View
            key={cat.id}
            className={`${styles.categoryTab} ${selectedCategory === cat.id ? styles.active : ''} ${styles[`catRotate${index % 3}`]}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <Text className={styles.categoryIcon}>{cat.icon}</Text>
            <Text className={styles.categoryLabel}>{cat.label}</Text>
          </View>
        ))}
      </View>

      <View className={styles.productGrid}>
        {filteredProducts.map((product, index) => (
          <View 
            key={product.id} 
            className={`${styles.productWrapper} ${styles[`itemRotate${index % 6}`]}`}
            onClick={() => handleProductClick(product.id)}
          >
            <ProductCard product={product} />
          </View>
        ))}
      </View>

      <View className={styles.emptyState} style={{ display: filteredProducts.length === 0 ? 'block' : 'none' }}>
        <Text className={styles.emptyIcon}>🕯️</Text>
        <Text className={styles.emptyText}>没有找到匹配的物品</Text>
        <Text className={styles.emptyHint}>试试其他分类或关键词</Text>
      </View>

      <View className={styles.footer}>
        <Text className={styles.footerText}>自由交换 · 无货币主义</Text>
      </View>
    </ScrollView>
  );
};

export default BlackMarket;
