import * as Keychain from 'react-native-keychain';

const SERVICE_NAME = 'ServiceConnectAuth';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

export const tokenStorage = {
  async saveTokens(
    accessToken: string,
    refreshToken: string,
  ): Promise<void> {
    await Keychain.setGenericPassword(
      ACCESS_TOKEN_KEY,
      JSON.stringify({
        accessToken,
        refreshToken,
      }),
      {
        service: SERVICE_NAME,
      },
    );
  },

  async getTokens(): Promise<{
    accessToken: string;
    refreshToken: string;
  } | null> {
    const credentials = await Keychain.getGenericPassword({
      service: SERVICE_NAME,
    });

    if (!credentials) {
      return null;
    }

    try {
      return JSON.parse(credentials.password);
    } catch {
      return null;
    }
  },

  async clearTokens(): Promise<void> {
    await Keychain.resetGenericPassword({
      service: SERVICE_NAME,
    });
  },
};