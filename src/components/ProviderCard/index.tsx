import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from './style';
import { RecommendedProvider } from '../../types/home';
interface Props {
  provider: RecommendedProvider;
  onPress?: (
    provider: RecommendedProvider,
  ) => void;
}

const ProviderCard = ({
  provider,
  onPress,
}: Props) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(provider)}
      activeOpacity={0.7}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {provider.name.charAt(0)}
        </Text>
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text
            style={styles.name}
            numberOfLines={1}
          >
            {provider.name}
          </Text>

          {provider.verified && (
            <Text style={styles.verified}>
              ✓
            </Text>
          )}
        </View>

        <Text style={styles.category}>
          {provider.category}
        </Text>

        <View style={styles.meta}>
          <Text style={styles.rating}>
            ★ {provider.rating}
          </Text>

          <Text style={styles.reviews}>
            ({provider.reviewCount})
          </Text>

          <Text style={styles.distance}>
            • {provider.distance} km
          </Text>
        </View>
      </View>

      <View style={styles.priceContainer}>
        <Text style={styles.price}>
        
  Rs. {Number(provider.hourlyRate || 0).toFixed(0)}
        </Text>

        <Text style={styles.hour}>
          /hr
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ProviderCard;