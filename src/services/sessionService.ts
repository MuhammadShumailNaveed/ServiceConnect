import { authRepository } from './authRepositories';
import { tokenStorage } from './token';

export const sessionService = {
  async restoreSession() {
    const tokens = await tokenStorage.getTokens();

    if (!tokens) {
      return null;
    }

    try {
      const user = await authRepository.me();

      return {
        user,
        accessToken: tokens.accessToken,
      };
    } catch {
      await tokenStorage.clearTokens();

      return null;
    }
  },
};