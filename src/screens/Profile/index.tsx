import React from 'react';
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
} from 'react-native';

import { useAuth } from '../../store/useAuth';

const ProfileScreen = () => {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView>
      <Text>
        {user?.firstName} {user?.lastName}
      </Text>

      <Text>{user?.email}</Text>

      <TouchableOpacity onPress={logout}>
        <Text>Logout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ProfileScreen;