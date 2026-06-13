import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import type { Product } from '@/types';
import styles from './index.module.scss';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const rotations = [-2, 1.5, -1, 2.5, -3, 1];
  const randomRotation = rotations[Math.floor(Math.random() * rotations.length)];

  return (
    <View 
      className={styles.productCard}
      style={{ transform: `rotate(${randomRotation}deg)` }}
      onClick={onClick}
    >
      <View className={styles.imageWrapper}>
        <Image src={product.image} mode="aspectFill" className={styles.productImage} />
        <View className={styles.stickers}>
          {product.stickers.map((sticker, index) => (
            <Text 
              key={index} 
              className={styles.sticker}
              style={{ 
                top: `${10 + index * 25}%`, 
                right: `${5 + index * 5}%`,
                transform: `rotate(${index % 2 === 0 ? -5 : 5}deg)`
              }}
            >
              {sticker}
            </Text>
          ))}
        </View>
      </View>
      <View className={styles.info}>
        <Text className={styles.name}>{product.name}</Text>
        <Text className={styles.description}>{product.description}</Text>
        <View className={styles.priceRow}>
          {product.isExchangeOnly ? (
            <Text className={styles.exchangeText}>交换: {product.exchangeItem}</Text>
          ) : (
            <Text className={styles.price}>
              <Text className={styles.currency}>¥</Text>
              {product.price}
            </Text>
          )}
        </View>
        <View className={styles.tags}>
          {product.tags.slice(0, 2).map((tag, index) => (
            <Text key={index} className={styles.tag}>{tag}</Text>
          ))}
        </View>
      </View>
    </View>
  );
};

export default ProductCard;
