import { authApi } from '../../services/authApi';
import { apiClient } from '../../api/client';

jest.mock('../../api/client', () => ({
  apiClient: {
    post: jest.fn(),
  },
}));

describe('TC-AUTH-01: Customer Registration', () => {
  const mockedPost = apiClient.post as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should successfully register a customer with valid details', async () => {
    const registerPayload = {
      firstName: 'Mobile',
      lastName: 'Test',
      email: 'test@example.com',
      phoneNumber: '03009999999',
      password: 'Password123!',
      passwordConfirmation: 'Password123!',
    };

    mockedPost.mockResolvedValueOnce({
      data: {
        message: 'User registered successfully',
        user: {
          id: 40,
          first_name: 'Mobile',
          last_name: 'Test',
          email: 'test@example.com',
          phone_number: '03009999999',
          role: 'customer',
          status: 'active',
        },
      },
    });

    const result = await authApi.register(
      registerPayload,
    );

    expect(mockedPost).toHaveBeenCalledTimes(1);

    expect(mockedPost).toHaveBeenCalledWith(
      '/auth/register',
      {
        user: {
          first_name: 'Mobile',
          last_name: 'Test',
          email: 'test@example.com',
          phone_number: '03009999999',
          password: 'Password123!',
          password_confirmation: 'Password123!',
        },
      },
    );

    expect(result).toEqual({
      message: 'User registered successfully',

      user: {
        id: '40',
        firstName: 'Mobile',
        lastName: 'Test',
        email: 'test@example.com',
        phoneNumber: '03009999999',
        role: 'customer',
        status: 'active',
      },
    });
  });

  it('should fail registration when the email already exists', async () => {
    const registerPayload = {
      firstName: 'Mobile',
      lastName: 'Test',
      email: 'existing@example.com',
      phoneNumber: '03009999999',
      password: 'Password123!',
      passwordConfirmation: 'Password123!',
    };

    mockedPost.mockRejectedValueOnce({
      response: {
        status: 422,
        data: {
          message: 'Email has already been taken',
        },
      },
    });

    await expect(
      authApi.register(registerPayload),
    ).rejects.toMatchObject({
      response: {
        status: 422,
        data: {
          message: 'Email has already been taken',
        },
      },
    });

    expect(mockedPost).toHaveBeenCalledTimes(1);

    expect(mockedPost).toHaveBeenCalledWith(
      '/auth/register',
      {
        user: {
          first_name: 'Mobile',
          last_name: 'Test',
          email: 'existing@example.com',
          phone_number: '03009999999',
          password: 'Password123!',
          password_confirmation: 'Password123!',
        },
      },
    );
  });

  it('should fail registration when the server returns an error', async () => {
    const registerPayload = {
      firstName: 'Mobile',
      lastName: 'Test',
      email: 'test@example.com',
      phoneNumber: '03009999999',
      password: 'Password123!',
      passwordConfirmation: 'Password123!',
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
      authApi.register(registerPayload),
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

  it('should propagate the API error when registration fails', async () => {
    const registerPayload = {
      firstName: 'Mobile',
      lastName: 'Test',
      email: 'test@example.com',
      phoneNumber: '03009999999',
      password: 'Password123!',
      passwordConfirmation: 'Password123!',
    };

    const apiError = {
      response: {
        status: 422,
        data: {
          message: 'Validation failed',
        },
      },
    };

    mockedPost.mockRejectedValueOnce(apiError);

    await expect(
      authApi.register(registerPayload),
    ).rejects.toBe(apiError);

    expect(mockedPost).toHaveBeenCalledTimes(1);
  });
});