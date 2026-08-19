import React, {
  useEffect,
} from 'react';

import {
  NavigationContainer,
} from '@react-navigation/native';

import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';

import SplashScreen from '../screens/SplashScreen';

import {
  useAppDispatch,
  useAppSelector,
} from '../store/hooks';

import {
  setCredentials,
  setInitializing,
} from '../store/authSlice';

import {
  sessionService,
} from '../services/sessionService';

const RootNavigator = () => {
  const dispatch = useAppDispatch();

  const {
    isAuthenticated,
    isInitializing,
  } = useAppSelector(
    state => state.auth,
  );

  useEffect(() => {
    const initialize = async () => {
      try {
        const session =
          await sessionService.restoreSession();

        if (session) {
          dispatch(
            setCredentials({
              user: session.user,
              accessToken:
                session.accessToken,
            }),
          );
        }
      } catch (error) {
        console.log(
          'Session restore error:',
          error,
        );
      } finally {
        dispatch(
          setInitializing(false),
        );
      }
    };

    initialize();
  }, [dispatch]);

  if (isInitializing) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <AppNavigator />
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
};

export default RootNavigator;