import { authApi } from '../../services/authApi';
import { apiClient } from '../../api/client';
jest.mock('../../api/client', () => ({
  apiClient: {
    post: jest.fn(),
  },
}));

describe('TC-AUTH-02: Customer Login', () => {
  const mockedPost =
    apiClient.post as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should successfully login a customer with valid credentials', async () => {
    const loginPayload = {
      email: 'test@example.com',
      password: 'Password123!',
    };

    mockedPost.mockResolvedValueOnce({
      data: {
        message: 'Login successful',

        access_token:
          'test-access-token',

        refresh_token:
          'test-refresh-token',

        user: {
          id: 39,

          first_name:
            'Mobile',

          last_name:
            'Test',

          email:
            'test@example.com',

          phone_number:
            '03009999999',

          role:
            'customer',

          status:
            'active',
        },
      },
    });

    const result =
      await authApi.login(
        loginPayload,
      );

    expect(mockedPost).toHaveBeenCalledTimes(1);

    expect(mockedPost).toHaveBeenCalledWith(
      '/auth/login',
      loginPayload,
    );

    expect(result).toEqual({
      user: {
        id: '39',

        firstName:
          'Mobile',

        lastName:
          'Test',

        email:
          'test@example.com',

        phoneNumber:
          '03009999999',

        role:
          'customer',

        status:
          'active',
      },

      tokens: {
        accessToken:
          'test-access-token',

        refreshToken:
          'test-refresh-token',
      },
    });
  });
    it('should fail login with invalid credentials', async () => {
    const loginPayload = {
      email: 'test@example.com',
      password: 'WrongPassword123!',
    };

    mockedPost.mockRejectedValueOnce({
      response: {
        status: 401,
        data: {
          message: 'Invalid credentials',
        },
      },
    });

    await expect(
      authApi.login(loginPayload),
    ).rejects.toMatchObject({
      response: {
        status: 401,
        data: {
          message: 'Invalid credentials',
        },
      },
    });

    expect(mockedPost).toHaveBeenCalledTimes(1);

    expect(mockedPost).toHaveBeenCalledWith(
      '/auth/login',
      loginPayload,
    );
  });

  it('should fail login when the server returns an error', async () => {
    const loginPayload = {
      email: 'test@example.com',
      password: 'Password123!',
    };

    mockedPost.mockRejectedValueOnce({
      response: {
        status: 500,
        data: {
          message: 'Internal server error',
        },
      },
    });

    await expect(
      authApi.login(loginPayload),
    ).rejects.toMatchObject({
      response: {
        status: 500,
        data: {
          message: 'Internal server error',
        },
      },
    });

    expect(mockedPost).toHaveBeenCalledTimes(1);

    expect(mockedPost).toHaveBeenCalledWith(
      '/auth/login',
      loginPayload,
    );
  });

  it('should propagate the API error when login fails', async () => {
    const loginPayload = {
      email: 'test@example.com',
      password: 'Password123!',
    };

    const apiError = {
      response: {
        status: 401,
        data: {
          message: 'Invalid email or password',
        },
      },
    };

    mockedPost.mockRejectedValueOnce(apiError);

    await expect(
      authApi.login(loginPayload),
    ).rejects.toBe(apiError);

    expect(mockedPost).toHaveBeenCalledTimes(1);
  });
});