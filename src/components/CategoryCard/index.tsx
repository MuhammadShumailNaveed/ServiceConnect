import React from 'react';
import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from './style';
import { ServiceCategory } from '../../types/home';

interface Props {
  category: ServiceCategory;
  onPress?: (category: ServiceCategory) => void;
}

const CategoryCard = ({
  category,
  onPress,
}: Props) => {
  const getIcon = () => {
    switch (category.name) {
      case 'Plumbing':
        return '🔧';

      case 'Electrical':
        return '⚡';

      case 'Cleaning':
        return '✨';

      case 'HVAC':
        return '❄️';

      case 'Painting':
        return '🎨';

      default:
        return '🛠️';
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(category)}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: category.color,
          },
        ]}
      >
        <Text style={styles.icon}>
          {getIcon()}
        </Text>
      </View>

      <Text
        style={styles.name}
        numberOfLines={1}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );
};

export default CategoryCard;