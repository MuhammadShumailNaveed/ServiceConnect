import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from './style';

interface Props {
  title: string;
  actionLabel?: string;
  onPress?: () => void;
}

const SectionHeader = ({
  title,
  actionLabel = 'See all',
  onPress,
}: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title}
      </Text>

      {onPress && (
        <TouchableOpacity
          onPress={onPress}
        >
          <Text style={styles.action}>
            {actionLabel}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SectionHeader;