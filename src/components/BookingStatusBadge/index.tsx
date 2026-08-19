import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

import {
  BookingStatus,
} from '../../types/bookings';

interface Props {
  status: BookingStatus;
}

const STATUS_CONFIG: Record<
  BookingStatus,
  {
    label: string;
    backgroundColor: string;
    textColor: string;
  }
> = {
  pending: {
    label: 'Pending',
    backgroundColor: '#FFF4E5',
    textColor: '#B86B00',
  },

  accepted: {
    label: 'Accepted',
    backgroundColor: '#EAF6FF',
    textColor: '#1677B7',
  },

  rejected: {
    label: 'Rejected',
    backgroundColor: '#FDECEC',
    textColor: '#C62828',
  },

  confirmed: {
    label: 'Confirmed',
    backgroundColor: '#EAF7EE',
    textColor: '#218838',
  },

  in_progress: {
    label: 'In Progress',
    backgroundColor: '#EEF0FF',
    textColor: '#4C54B5',
  },

  completed: {
    label: 'Completed',
    backgroundColor: '#E8F7EF',
    textColor: '#16834A',
  },

  cancelled: {
    label: 'Cancelled',
    backgroundColor: '#F3F3F3',
    textColor: '#666666',
  },
};

const BookingStatusBadge = ({
  status,
}: Props) => {
  const config =
    STATUS_CONFIG[status];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor:
            config.backgroundColor,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: config.textColor,
          },
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
};

const styles =
  StyleSheet.create({
    container: {
      alignSelf: 'flex-start',
      paddingHorizontal:
        spacing.sm,
      paddingVertical:
        spacing.xs,
      borderRadius: 999,
    },

    text: {
      ...typography.caption,
      fontWeight: '700',
    },
  });

export default BookingStatusBadge;