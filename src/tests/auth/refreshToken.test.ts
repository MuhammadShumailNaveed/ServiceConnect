import { authApi } from '../../services/authApi';
import { apiClient } from '../../api/client';

jest.mock('../../api/client', () => ({
  apiClient: {
    post: jest.fn(),
  },
}));

describe('TC-AUTH-04: Refresh Token', () => {
  const mockedPost = apiClient.post as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should successfully refresh the access token', async () => {
    const refreshToken = 'test-refresh-token';

    mockedPost.mockResolvedValueOnce({
      data: {
        access_token: 'new-access-token',
        refresh_token: 'new-refresh-token',
      },
    });

    const result = await authApi.refresh(
      refreshToken,
    );

    expect(mockedPost).toHaveBeenCalledTimes(1);

    expect(mockedPost).toHaveBeenCalledWith(
      '/auth/refresh',
      {
        refresh_token: refreshToken,
      },
    );

    expect(result).toEqual({
      access_token: 'new-access-token',
      refresh_token: 'new-refresh-token',
    });
  });

  it('should fail when the refresh token is invalid', async () => {
    const refreshToken = 'invalid-refresh-token';

    mockedPost.mockRejectedValueOnce({
      response: {
        status: 401,
        data: {
          message: 'Invalid refresh token',
        },
      },
    });

    await expect(
      authApi.refresh(refreshToken),
    ).rejects.toMatchObject({
      response: {
        status: 401,
        data: {
          message: 'Invalid refresh token',
        },
      },
    });

    expect(mockedPost).toHaveBeenCalledTimes(1);

    expect(mockedPost).toHaveBeenCalledWith(
      '/auth/refresh',
      {
        refresh_token: refreshToken,
      },
    );
  });

  it('should fail when the refresh endpoint returns a server error', async () => {
    const refreshToken = 'test-refresh-token';

    mockedPost.mockRejectedValueOnce({
      response: {
        status: 500,
        data: {
          message: 'Internal server error',
        },
      },
    });

    await expect(
      authApi.refresh(refreshToken),
    ).rejects.toMatchObject({
      response: {
        status: 500,
        data: {
          message: 'Internal server error',
        },
      },
    });

    expect(mockedPost).toHaveBeenCalledTimes(1);
  });

  it('should propagate the API error when token refresh fails', async () => {
    const refreshToken = 'test-refresh-token';

    const apiError = {
      response: {
        status: 401,
        data: {
          message: 'Unauthorized',
        },
      },
    };

    mockedPost.mockRejectedValueOnce(apiError);

    await expect(
      authApi.refresh(refreshToken),
    ).rejects.toBe(apiError);

    expect(mockedPost).toHaveBeenCalledTimes(1);

    expect(mockedPost).toHaveBeenCalledWith(
      '/auth/refresh',
      {
        refresh_token: refreshToken,
      },
    );
  });
});