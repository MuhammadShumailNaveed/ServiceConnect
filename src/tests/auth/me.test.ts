import { authApi } from '../../services/authApi';
import { apiClient } from '../../api/client';

jest.mock('../../api/client', () => ({
  apiClient: {
    get: jest.fn(),
  },
}));

describe('TC-AUTH-03: Get Current User', () => {
  const mockedGet = apiClient.get as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should successfully get the current customer', async () => {
    mockedGet.mockResolvedValueOnce({
      data: {
        id: 40,
        first_name: 'Mobile',
        last_name: 'Test',
        email: 'test@example.com',
        phone_number: '03009999999',
        role: 'customer',
        status: 'active',
      },
    });

    const result = await authApi.me();

    expect(mockedGet).toHaveBeenCalledTimes(1);

    expect(mockedGet).toHaveBeenCalledWith(
      '/auth/me',
    );

    expect(result).toEqual({
      id: '40',
      firstName: 'Mobile',
      lastName: 'Test',
      email: 'test@example.com',
      phoneNumber: '03009999999',
      role: 'customer',
      status: 'active',
    });
  });

  it('should successfully get the current customer when response is wrapped in user', async () => {
    mockedGet.mockResolvedValueOnce({
      data: {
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

    const result = await authApi.me();

    expect(mockedGet).toHaveBeenCalledTimes(1);

    expect(mockedGet).toHaveBeenCalledWith(
      '/auth/me',
    );

    expect(result).toEqual({
      id: '40',
      firstName: 'Mobile',
      lastName: 'Test',
      email: 'test@example.com',
      phoneNumber: '03009999999',
      role: 'customer',
      status: 'active',
    });
  });

  it('should handle a suspended customer correctly', async () => {
    mockedGet.mockResolvedValueOnce({
      data: {
        id: 41,
        first_name: 'Suspended',
        last_name: 'Customer',
        email: 'suspended@example.com',
        phone_number: '03008888888',
        role: 'customer',
        status: 'suspended',
      },
    });

    const result = await authApi.me();

    expect(result).toEqual({
      id: '41',
      firstName: 'Suspended',
      lastName: 'Customer',
      email: 'suspended@example.com',
      phoneNumber: '03008888888',
      role: 'customer',
      status: 'suspended',
    });
  });

  it('should propagate the API error when getting the current user fails', async () => {
    const apiError = {
      response: {
        status: 401,
        data: {
          message: 'Unauthorized',
        },
      },
    };

    mockedGet.mockRejectedValueOnce(apiError);

    await expect(
      authApi.me(),
    ).rejects.toBe(apiError);

    expect(mockedGet).toHaveBeenCalledTimes(1);

    expect(mockedGet).toHaveBeenCalledWith(
      '/auth/me',
    );
  });
});