import { useCallback } from 'react';

import { authRepository } from '../services/authRepositories';
import { tokenStorage } from '../services/token';

import {
  logout as logoutAction,
  setCredentials,
} from '../store/authSlice';

import {
  useAppDispatch,
  useAppSelector,
} from '../store/hooks';

export const useAuth = () => {
  const dispatch = useAppDispatch();

  const {
    user,
    accessToken,
    isAuthenticated,
  } = useAppSelector(state => state.auth);

  const login = useCallback(
    async (
      email: string,
      password: string,
    ) => {
      const response =
        await authRepository.login({
          email,
          password,
        });

      await tokenStorage.saveTokens(
        response.tokens.accessToken,
        response.tokens.refreshToken,
      );

      dispatch(
        setCredentials({
          user: response.user,
          accessToken: response.tokens.accessToken,
        }),
      );

      return response;
    },
    [dispatch],
  );

  const logout = useCallback(async () => {
    try {
      await authRepository.logout();
    } finally {
      await tokenStorage.clearTokens();
      dispatch(logoutAction());
    }
  }, [dispatch]);

  return {
    user,
    accessToken,
    isAuthenticated,
    login,
    logout,
  };
};