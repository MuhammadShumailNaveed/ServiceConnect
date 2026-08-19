import React from 'react';

import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  BookingAttachment,
} from '../../types/bookings';

interface Props {
  attachment: BookingAttachment;
  onRemove: () => void;
}

const AttachmentPreview = ({
  attachment,
  onRemove,
}: Props) => {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: attachment.uri,
        }}
        style={styles.image}
      />

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onRemove}
        style={styles.removeButton}
      >
        <Text style={styles.removeText}>
          ×
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 100,
    height: 100,
    borderRadius: 14,
    overflow: 'visible',
    marginRight: 10,
    marginBottom: 10,
  },

  image: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
    backgroundColor: '#F2F2F2',
  },

  removeButton: {
    position: 'absolute',
    right: -7,
    top: -7,
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: '#222222',
    alignItems: 'center',
    justifyContent: 'center',
  },

  removeText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
});

export default AttachmentPreview;