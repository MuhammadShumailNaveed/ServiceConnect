import {authApi} from '../../services/authApi';
import {apiClient} from '../../api/client';

jest.mock('../../api/client', () => ({
  apiClient: {
    post: jest.fn(),
  },
}));

describe('TC-AUTH-03: Forgot Password', () => {
  const mockedPost =
    apiClient.post as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should successfully request a password reset', async () => {
    const email =
      'test@example.com';

    mockedPost.mockResolvedValueOnce({
      data: {
        message:
          'Password reset email sent successfully',

        reset_token:
          'test-reset-token',
      },
    });

    const result =
      await authApi.forgotPassword(
        email,
      );

    expect(
      mockedPost,
    ).toHaveBeenCalledTimes(1);

    expect(
      mockedPost,
    ).toHaveBeenCalledWith(
      '/auth/forgot-password',
      {
        email,
      },
    );

    expect(result).toEqual({
      message:
        'Password reset email sent successfully',

      reset_token:
        'test-reset-token',
    });
  });

  it('should fail when the email does not exist', async () => {
    const email =
      'unknown@example.com';

    const apiError = {
      response: {
        status: 404,
        data: {
          message:
            'User not found',
        },
      },
    };

    mockedPost.mockRejectedValueOnce(
      apiError,
    );

    await expect(
      authApi.forgotPassword(
        email,
      ),
    ).rejects.toEqual(
      apiError,
    );

    expect(
      mockedPost,
    ).toHaveBeenCalledTimes(1);

    expect(
      mockedPost,
    ).toHaveBeenCalledWith(
      '/auth/forgot-password',
      {
        email,
      },
    );
  });

  it('should fail when the server returns an error', async () => {
    const email =
      'test@example.com';

    const apiError = {
      response: {
        status: 500,
        data: {
          message:
            'Internal server error',
        },
      },
    };

    mockedPost.mockRejectedValueOnce(
      apiError,
    );

    await expect(
      authApi.forgotPassword(
        email,
      ),
    ).rejects.toEqual(
      apiError,
    );
  });

  it('should propagate the API error when forgot password fails', async () => {
    const email =
      'test@example.com';

    const apiError =
      new Error(
        'Network error',
      );

    mockedPost.mockRejectedValueOnce(
      apiError,
    );

    await expect(
      authApi.forgotPassword(
        email,
      ),
    ).rejects.toThrow(
      'Network error',
    );

    expect(
      mockedPost,
    ).toHaveBeenCalledTimes(1);
  });
});