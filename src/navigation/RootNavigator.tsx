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


// ======================================================
// COMPATIBILITY TYPE EXPORT
// ======================================================

export type {
  RootStackParamList,
} from './types';


// ======================================================
// ROOT NAVIGATOR
// ======================================================

const RootNavigator = () => {

  const dispatch =
    useAppDispatch();

  const {
    isAuthenticated,
    isInitializing,
  } =
    useAppSelector(
      state => state.auth,
    );


  // ====================================================
  // RESTORE SESSION
  // ====================================================

  useEffect(() => {

    const initialize =
      async () => {

        try {

          const session =
            await sessionService
              .restoreSession();

          if (session) {

            dispatch(
              setCredentials({
                user:
                  session.user,

                accessToken:
                  session.accessToken,
              }),
            );

          }

        } catch (error) {

          console.error(
            'Session restore failed:',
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


  // ====================================================
  // SPLASH
  // ====================================================

  if (isInitializing) {

    return (
      <SplashScreen />
    );

  }


  // ====================================================
  // ROOT NAVIGATION
  // ====================================================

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