import React from 'react';
import {
  View,
} from 'react-native';
import { styles } from './style';
const ProviderSkeleton = () => {
  return (
    <View style={styles.container}>
      <View style={styles.avatar} />

      <View style={styles.info}>
        <View style={styles.lineLarge} />
        <View style={styles.lineSmall} />
        <View style={styles.lineMedium} />
      </View>

      <View style={styles.price} />
    </View>
  );
};

export default ProviderSkeleton;