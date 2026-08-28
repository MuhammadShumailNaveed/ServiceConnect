import {
  apiClient,
} from '../api/client';

import {
  tokenStorage,
} from './token';

import type {
  AuthResponse,
  User,
} from '../types/auth';

// ----------------------------------------------------
// REQUEST TYPES
// ----------------------------------------------------

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  passwordConfirmation: string;
}
export interface RegisterResponse {
  message: string;
  user: User;
}
// ----------------------------------------------------
// BACKEND USER
// ----------------------------------------------------

interface BackendUser {
  id:
    number |
    string;

  first_name:
    string;

  last_name:
    string;

  email:
    string;

  phone_number?:
    string |
    null;

  role:
    'customer' |
    'provider' |
    'admin';

  status?:
    string |
    null;
}

// ----------------------------------------------------
// LOGIN RESPONSE
// ----------------------------------------------------

interface BackendLoginResponse {
  message:
    string;

  access_token:
    string;

  refresh_token:
    string;

  user:
    BackendUser;
}

// ----------------------------------------------------
// REGISTER RESPONSE
// ----------------------------------------------------

interface BackendRegisterResponse {
  message:
    string;

  user: {
    id:
      number |
      string;

    first_name:
      string;

    last_name:
      string;

    email:
      string;

    phone_number?:
      string |
      null;
  };
}

// ----------------------------------------------------
// MAP BACKEND USER
// ----------------------------------------------------

const mapBackendUser = (
  user:
    BackendUser,
): User => {

  return {

    id:
      String(
        user.id,
      ),

    firstName:
      user.first_name,

    lastName:
      user.last_name,

    email:
      user.email,

    phoneNumber:
      user.phone_number ??
      undefined,

    role:
      user.role,

    status:
      user.status ===
        'suspended'
        ? 'suspended'
        : 'active',
  };
};

// ----------------------------------------------------
// AUTH API
// ----------------------------------------------------

export const authApi = {

  // --------------------------------------------------
  // LOGIN
  // POST /api/v1/auth/login
  // --------------------------------------------------

  async login(
    payload:
      LoginPayload,
  ): Promise<AuthResponse> {

    const response =
      await apiClient.post<
        BackendLoginResponse
      >(
        '/auth/login',
        payload,
      );

    const data =
      response.data;

    return {

      user:
        mapBackendUser(
          data.user,
        ),

      tokens: {

        accessToken:
          data.access_token,

        refreshToken:
          data.refresh_token,
      },
    };
  },

  // --------------------------------------------------
  // REGISTRATION
  // POST /api/v1/auth/register
  // --------------------------------------------------
async register(
  payload: RegisterPayload,
): Promise<RegisterResponse> {
  const response = await apiClient.post(
    '/auth/register',
    {
      user: {
        first_name: payload.firstName,
        last_name: payload.lastName,
        email: payload.email,
        phone_number: payload.phoneNumber,
        password: payload.password,
        password_confirmation:
          payload.passwordConfirmation,
      },
    },
  );

  const data = response.data;

  return {
    message: data.message,
    user: mapBackendUser(data.user),
  };
},
  // --------------------------------------------------
  // GET CURRENT USER
  // GET /api/v1/auth/me
  // --------------------------------------------------

  async me():
    Promise<User> {

    const response =
      await apiClient.get<
        BackendUser |
        {
          user:
            BackendUser;
        }
      >(
        '/auth/me',
      );

    const data =
      response.data;

    const user =
      (
        data as
        {
          user?:
            BackendUser;
        }
      )?.user ??
      (
        data as
        BackendUser
      );

    return mapBackendUser(
      user,
    );
  },

  // --------------------------------------------------
  // REFRESH TOKEN
  // POST /api/v1/auth/refresh
  // --------------------------------------------------

  async refresh(
    refreshToken:
      string,
  ) {

    const response =
      await apiClient.post(
        '/auth/refresh',
        {
          refresh_token:
            refreshToken,
        },
      );

    return response.data;
  },

  // --------------------------------------------------
  // LOGOUT
  // DELETE /api/v1/auth/logout
  // --------------------------------------------------

  async logout():
    Promise<void> {

    // Rails' DELETE /auth/logout looks up the refresh
    // token to revoke it, so it must be sent in the
    // request body. Read it before the caller clears
    // Keychain storage.
    const tokens =
      await tokenStorage.getTokens();

    if (!tokens?.refreshToken) {
      // Nothing to revoke server-side; still succeed
      // locally so the user can sign out.
      return;
    }

    await apiClient.delete(
      '/auth/logout',
      {
        data: {
          refresh_token:
            tokens.refreshToken,
        },
      },
    );
  },

  // --------------------------------------------------
  // FORGOT PASSWORD
  // POST /api/v1/auth/forgot-password
  // --------------------------------------------------

  async forgotPassword(
    email:
      string,
  ): Promise<{
    message:
      string;

    reset_token:
      string;
  }> {

    const response =
      await apiClient.post(
        '/auth/forgot-password',
        {
          email,
        },
      );

    return response.data;
  },

  // --------------------------------------------------
  // RESET PASSWORD
  // POST /api/v1/auth/reset-password
  // --------------------------------------------------

  async resetPassword(
    token:
      string,

    password:
      string,

    passwordConfirmation:
      string,
  ): Promise<{
    message:
      string;
  }> {

    const response =
      await apiClient.post(
        '/auth/reset-password',
        {
          reset_token:
            token,

          password,

          password_confirmation:
            passwordConfirmation,
        },
      );

    return response.data;
  },
};