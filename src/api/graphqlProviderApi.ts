import {
  graphqlClient,
} from './graphqlClient';


/*
 * ======================================================
 * PROVIDER TYPES
 * ======================================================
 */

export interface GraphQLProviderService {
  id: string;

  providerProfileId: string;

  serviceCategoryId: string;

  description?: string;

  basePrice?: number;

  durationMinutes?: number;

  active?: boolean;
}


export interface GraphQLProvider {
  id: string;

  userId: string;

  businessName: string;

  description?: string;

  experienceYears?: number;

  hourlyRate?: number;

  approvalStatus?: string;

  averageRating?: number;

  totalReviews?: number;

  profileImageUrl?: string;
}


export interface GraphQLProviderDetails
  extends GraphQLProvider {

  services: GraphQLProviderService[];
}


export interface GraphQLAvailability {
  id: string;

  providerProfileId: string;

  dayOfWeek: number;

  startTime: string;

  endTime: string;

  active: boolean;
}


export interface GraphQLReview {
  id: string;

  customerId: string;

  providerId: string;

  bookingId: string;

  rating: number;

  comment?: string;

  createdAt: string;

  updatedAt: string;
}


/*
 * ======================================================
 * PROVIDER LIST RESPONSE
 * ======================================================
 */

interface ProvidersResponse {
  providers: GraphQLProvider[];
}


/*
 * ======================================================
 * PROVIDER DETAIL RESPONSE
 * ======================================================
 */

interface ProviderResponse {
  provider:
    | GraphQLProviderDetails
    | null;
}


/*
 * ======================================================
 * AVAILABILITY RESPONSE
 * ======================================================
 */

interface AvailabilitiesResponse {
  availabilities:
    GraphQLAvailability[];
}


/*
 * ======================================================
 * REVIEWS RESPONSE
 * ======================================================
 */

interface ReviewsResponse {
  reviews:
    GraphQLReview[];
}


/*
 * ======================================================
 * PROVIDERS QUERY
 * ======================================================
 *
 * Verified backend query:
 *
 * providers(serviceCategoryId: ID)
 * ======================================================
 */

const PROVIDERS_QUERY = `
  query Providers(
    $serviceCategoryId: ID
  ) {
    providers(
      serviceCategoryId:
        $serviceCategoryId
    ) {
      id
      userId
      businessName
      description
      experienceYears
      hourlyRate
      approvalStatus
      averageRating
      totalReviews
      profileImageUrl
    }
  }
`;



const PROVIDER_QUERY = `
  query Provider(
    $id: ID!
  ) {
    provider(
      id: $id
    ) {
      id
      userId
      businessName
      description
      experienceYears
      hourlyRate
      approvalStatus
      averageRating
      totalReviews
      profileImageUrl

      services {
        id
        providerProfileId
        serviceCategoryId
        description
        basePrice
        durationMinutes
        active
      }
    }
  }
`;



const AVAILABILITIES_QUERY = `
  query {
    availabilities {
      id
      providerProfileId
      dayOfWeek
      startTime
      endTime
      active
    }
  }
`;



const REVIEWS_QUERY = `
  query {
    reviews {
      id
      customerId
      providerId
      bookingId
      rating
      comment
      createdAt
      updatedAt
    }
  }
`;




export const graphqlProviderApi = {

  

  async getProviders(
    serviceCategoryId?: string,
  ): Promise<
    GraphQLProvider[]
  > {

    const result =
      await graphqlClient.query<
        ProvidersResponse
      >(
        PROVIDERS_QUERY,

        serviceCategoryId
          ? {
              serviceCategoryId,
            }
          : undefined,
      );


    return (
      result.providers ??
      []
    );

  },




  async getProviderById(
    providerId: string,
  ): Promise<
    GraphQLProviderDetails
  > {

    const result =
      await graphqlClient.query<
        ProviderResponse
      >(
        PROVIDER_QUERY,

        {
          id:
            providerId,
        },
      );


    if (
      !result.provider
    ) {

      throw new Error(
        'Provider not found.',
      );

    }


    return result.provider;

  },


  /*
   * ----------------------------------------------------
   * GET AVAILABILITIES
   * ----------------------------------------------------
   */

  async getAvailabilities():
    Promise<
      GraphQLAvailability[]
    > {

    const result =
      await graphqlClient.query<
        AvailabilitiesResponse
      >(
        AVAILABILITIES_QUERY,
      );


    return (
      result.availabilities ??
      []
    );

  },


  /*
   * ----------------------------------------------------
   * GET PROVIDER AVAILABILITIES
   * ----------------------------------------------------
   *
   * The backend returns all availability records.
   *
   * We filter them locally by:
   *
   * providerProfileId
   * ----------------------------------------------------
   */

  async getProviderAvailabilities(
    providerId: string,
  ): Promise<
    GraphQLAvailability[]
  > {

    const availabilities =
      await this.getAvailabilities();


    return availabilities.filter(
      availability =>
        String(
          availability.providerProfileId,
        ) ===
        String(
          providerId,
        ),
    );

  },


  /*
   * ----------------------------------------------------
   * GET REVIEWS
   * ----------------------------------------------------
   */

  async getReviews():
    Promise<
      GraphQLReview[]
    > {

    const result =
      await graphqlClient.query<
        ReviewsResponse
      >(
        REVIEWS_QUERY,
      );


    return (
      result.reviews ??
      []
    );

  },


  /*
   * ----------------------------------------------------
   * GET PROVIDER REVIEWS
   * ----------------------------------------------------
   *
   * The backend returns all reviews.
   *
   * We filter them locally by:
   *
   * providerId
   * ----------------------------------------------------
   */

  async getProviderReviews(
    providerId: string,
  ): Promise<
    GraphQLReview[]
  > {

    const reviews =
      await this.getReviews();


    return reviews.filter(
      review =>
        String(
          review.providerId,
        ) ===
        String(
          providerId,
        ),
    );

  },

};