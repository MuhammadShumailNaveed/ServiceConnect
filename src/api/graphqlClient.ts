import {tokenStorage} from '../services/token';

const GRAPHQL_URL =
  'https://mounting-revenue-oak.ngrok-free.dev/graphql';

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{
    message: string;
  }>;
}

export const graphqlClient = {
  async query<T>(
    query: string,
    variables?: Record<string, unknown>,
  ): Promise<T> {
    const tokens =
      await tokenStorage.getTokens();

    if (!tokens?.accessToken) {
      throw new Error(
        'Authentication token is missing.',
      );
    }

    const response =
      await fetch(
        GRAPHQL_URL,
        {
          method: 'POST',

          headers: {
            Accept:
              'application/json',

            'Content-Type':
              'application/json',

            Authorization:
              `Bearer ${tokens.accessToken}`,
          },

          body: JSON.stringify({
            query,
            variables,
          }),
        },
      );

    if (!response.ok) {
      throw new Error(
        `GraphQL request failed with status code ${response.status}`,
      );
    }

    const result:
      GraphQLResponse<T> =
        await response.json();

    if (result.errors?.length) {
      throw new Error(
        result.errors[0].message,
      );
    }

    if (!result.data) {
      throw new Error(
        'GraphQL response did not contain data.',
      );
    }

    return result.data;
  },
};