import React from 'react';

import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { formatPrice } from '../../utils/currency';

import { styles } from './style';

import { RecentBooking } from '../../types/home';

interface Props {
  booking: RecentBooking;

  onPress?: (
    booking: RecentBooking,
  ) => void;
}

const BookingCard = ({
  booking,
  onPress,
}: Props) => {
  const isCompleted =
    booking.status === 'completed';

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() =>
        onPress?.(booking)
      }
      activeOpacity={0.7}
    >
      <View style={styles.icon}>
        <Text>🔧</Text>
      </View>

      <View style={styles.info}>
        <Text
          style={styles.service}
          numberOfLines={1}
        >
          {booking.serviceName}
        </Text>

        <Text
          style={styles.provider}
          numberOfLines={1}
        >
          {booking.providerName}
        </Text>

        <Text style={styles.date}>
          {booking.date}
          {' • '}
          {booking.time}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.amount}>
          {formatPrice(booking.amount)}
        </Text>

        <Text
          style={[
            styles.status,
            isCompleted
              ? styles.completed
              : styles.confirmed,
          ]}
        >
          {booking.status}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default BookingCard;