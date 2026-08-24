import React, {
  useEffect,
  useMemo,
  useState,
} from 'react';

import { formatPrice } from '../../utils/currency';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useNavigation,
  useRoute,
} from '@react-navigation/native';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import type {
  RouteProp,
} from '@react-navigation/native';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  RootState,
} from '../../store/store';

import {
  initializeBooking,
  setService,
} from '../../store/bookingSlice';

import { useGetProviderServicesQuery } from '../../api/endpoints/providerApi';
import type { ProviderService as ApiProviderService } from '../../types/providers';

import BookingProgress from '../../components/BookingProgress';

import BookingServiceCard from '../../components/BookingServiceCard';

import type {
  BookingService,
} from '../../types/bookings';

import type {
  RootStackParamList,
} from '../../navigation/types';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';



type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList,
    'SelectService'
  >;


type SelectServiceRouteProp =
  RouteProp<
    RootStackParamList,
    'SelectService'
  >;




const SelectServiceScreen =
  () => {

    const navigation =
      useNavigation<NavigationProp>();

    const route =
      useRoute<SelectServiceRouteProp>();

    const dispatch =
      useDispatch();



    const {
      providerId,
      providerName,
      serviceId,
    } =
      route.params;


//bookings
    const booking =
      useSelector(
        (state: RootState) =>
          state.booking,
      );



    const [
      providerServices,
      setProviderServices,
    ] = useState<
      ApiProviderService[]
    >([]);

    const [
      isLoading,
      setIsLoading,
    ] = useState(true);

    const [
      errorMessage,
      setErrorMessage,
    ] = useState<string | null>(
      null,
    );


    
    const { data: allProviderServices = [], isLoading: servicesLoading, isError: servicesError } =
      useGetProviderServicesQuery();

    useEffect(() => {
      const filtered = allProviderServices.filter(service =>
        String((service as any).providerProfileId ?? '') === String(providerId)
      );
      setProviderServices(filtered);
      setIsLoading(servicesLoading);
      setErrorMessage(servicesError ? 'We could not load this provider’s services. Please try again.' : null);
    }, [allProviderServices, providerId, servicesLoading, servicesError]);


    const bookingServices =
      useMemo<BookingService[]>(
        () => {

          return providerServices
            .map(
              service => {

                const price =
                  Number(service.price ?? 0);


                const duration =
                  Number(service.durationMinutes ?? 0);


                const serviceCategoryId =
                  String((service as any).serviceCategoryId ?? '');


                return {
                  id:
                    String(
                      service.id,
                    ),

                  serviceCategoryId,

                  name:
                    `Service #${serviceCategoryId}`,

                  description:
                    service.description ?? 'Professional service.',

                  price:
                    Number.isFinite(
                      price,
                    )
                      ? price
                      : 0,

                  priceUnit:
                    'per service',

                  durationMinutes:
                    Number.isFinite(
                      duration,
                    )
                      ? duration
                      : 0,
                };

              },
            );

        },
        [
          providerServices,
        ],
      );

//initializing bookings

    useEffect(() => {

      if (
        booking.providerId !==
        providerId
      ) {

        dispatch(
          initializeBooking({
            providerId,
            providerName,
          }),
        );

      }

    }, [
      providerId,
      providerName,
      booking.providerId,
      dispatch,
    ]);



    useEffect(() => {

      if (
        !serviceId ||
        booking.service?.id ===
          serviceId ||
        bookingServices.length ===
          0
      ) {
        return;
      }


      const selectedService =
        bookingServices.find(
          service =>
            String(
              service.id,
            ) ===
            String(
              serviceId,
            ),
        );


      if (
        selectedService
      ) {

        dispatch(
          setService(
            selectedService,
          ),
        );

      }

    }, [
      serviceId,
      booking.service?.id,
      bookingServices,
      dispatch,
    ]);



    const handleServiceSelect =
      (
        service: BookingService,
      ) => {

        dispatch(
          setService(
            service,
          ),
        );

      };



    const handleContinue =
      () => {

        if (
          !booking.service
        ) {
          return;
        }


    

        if (
          !booking.service.serviceCategoryId
        ) {

          return;

        }


        navigation.navigate(
          'SelectDateTime',
        );

      };



    if (
      isLoading
    ) {

      return (
        <SafeAreaView
          style={
            styles.container
          }
        >

          <View
            style={
              styles.centerContainer
            }
          >

            <ActivityIndicator
              size="large"
              color={
                colors.primary
              }
            />

            <Text
              style={
                styles.loadingText
              }
            >
              Loading services...
            </Text>

          </View>

        </SafeAreaView>
      );

    }



    if (
      errorMessage
    ) {

      return (
        <SafeAreaView
          style={
            styles.container
          }
        >

          <View
            style={
              styles.centerContainer
            }
          >

            <Text
              style={
                styles.errorIcon
              }
            >
              ⚠️
            </Text>


            <Text
              style={
                styles.errorTitle
              }
            >
              Services unavailable
            </Text>


            <Text
              style={
                styles.errorMessage
              }
            >
              {errorMessage}
            </Text>


            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.goBack()
              }
              style={
                styles.retryButton
              }
            >

              <Text
                style={
                  styles.retryButtonText
                }
              >
                Go Back
              </Text>

            </TouchableOpacity>

          </View>

        </SafeAreaView>
      );

    }



    if (
      bookingServices.length ===
      0
    ) {

      return (
        <SafeAreaView
          style={
            styles.container
          }
        >

          <View
            style={
              styles.centerContainer
            }
          >

            <Text
              style={
                styles.emptyIcon
              }
            >
              🛠️
            </Text>


            <Text
              style={
                styles.errorTitle
              }
            >
              No services available
            </Text>


            <Text
              style={
                styles.errorMessage
              }
            >
              This provider currently has
              no active services available
              for booking.
            </Text>


            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.goBack()
              }
              style={
                styles.retryButton
              }
            >

              <Text
                style={
                  styles.retryButtonText
                }
              >
                Go Back
              </Text>

            </TouchableOpacity>

          </View>

        </SafeAreaView>
      );

    }


    

    return (
      <SafeAreaView
        style={
          styles.container
        }
      >


        <View
          style={
            styles.header
          }
        >

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              navigation.goBack()
            }
            style={
              styles.backButton
            }
          >

            <Text
              style={
                styles.backIcon
              }
            >
              ‹
            </Text>

          </TouchableOpacity>


          <Text
            style={
              styles.title
            }
          >
            Book Service
          </Text>


          <View
            style={
              styles.placeholder
            }
          />

        </View>


        <BookingProgress
          currentStep={1}
        />



        <ScrollView
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.content
          }
        >

          <Text
            style={
              styles.heading
            }
          >
            Choose a service
          </Text>


          <Text
            style={
              styles.subtitle
            }
          >
            Select the service you want
            to book with{' '}
            {providerName ??
              'this provider'}.
          </Text>


          <View
            style={
              styles.services
            }
          >

            {bookingServices.map(
              service => (

                <BookingServiceCard
                  key={
                    service.id
                  }

                  service={
                    service
                  }

                  selected={
                    booking.service?.id ===
                    service.id
                  }

                  onPress={() =>
                    handleServiceSelect(
                      service,
                    )
                  }

                />

              ),
            )}

          </View>



          {booking.service && (

            <View
              style={
                styles.selectionCard
              }
            >

              <Text
                style={
                  styles.selectionLabel
                }
              >
                Selected service
              </Text>


              <Text
                style={
                  styles.selectionName
                }
              >
                {booking.service.name}
              </Text>


              <Text
                style={
                  styles.selectionDescription
                }
              >
                {booking.service.description}
              </Text>


              <Text
                style={
                  styles.selectionPrice
                }
              >
                Fixed price
                {' • '}
                {formatPrice(booking.total)}
              </Text>


              <Text
                style={
                  styles.selectionDuration
                }
              >
                Duration:{' '}
                {
                  booking.service
                    .durationMinutes
                }
                {' minutes'}
              </Text>


              <Text
                style={
                  styles.selectionCategory
                }
              >
                Service category:{' '}
                {
                  booking.service
                    .serviceCategoryId
                }
              </Text>

            </View>

          )}

        </ScrollView>



        <View
          style={
            styles.bottom
          }
        >

          <TouchableOpacity
            activeOpacity={0.8}
            disabled={
              !booking.service ||
              !booking.service
                .serviceCategoryId
            }
            onPress={
              handleContinue
            }
            style={[
              styles.button,

              (
                !booking.service ||
                !booking.service
                  .serviceCategoryId
              ) &&
                styles.disabledButton,
            ]}
          >

            <Text
              style={
                styles.buttonText
              }
            >
              Continue
            </Text>

          </TouchableOpacity>

        </View>

      </SafeAreaView>
    );

  };



const styles =
  StyleSheet.create({

    container: {
      flex: 1,

      backgroundColor:
        colors.background,
    },



    header: {
      height: 58,

      flexDirection:
        'row',

      alignItems:
        'center',

      justifyContent:
        'space-between',

      paddingHorizontal:
        spacing.md,

      backgroundColor:
        colors.surface,

      borderBottomWidth:
        1,

      borderBottomColor:
        colors.border,
    },


    backButton: {
      width: 40,

      height: 40,

      alignItems:
        'center',

      justifyContent:
        'center',
    },


    backIcon: {
      fontSize: 38,

      lineHeight: 40,

      color:
        colors.text,

      fontWeight:
        '300',
    },


    title: {
      ...typography.bodyMedium,

      color:
        colors.text,

      fontWeight:
        '700',
    },


    placeholder: {
      width: 40,
    },



    content: {
      padding:
        spacing.lg,

      paddingBottom:
        150,
    },


    heading: {
      ...typography.h2,

      color:
        colors.text,

      marginTop:
        spacing.md,
    },


    subtitle: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      marginTop:
        spacing.sm,

      lineHeight:
        20,
    },


    services: {
      marginTop:
        spacing.xl,
    },


    selectionCard: {
      marginTop:
        spacing.lg,

      padding:
        spacing.md,

      borderRadius:
        14,

      backgroundColor:
        colors.primaryLight,

      borderWidth:
        1,

      borderColor:
        colors.primary,
    },


    selectionLabel: {
      ...typography.caption,

      color:
        colors.textSecondary,

      fontWeight:
        '700',
    },


    selectionName: {
      ...typography.bodyMedium,

      color:
        colors.text,

      fontWeight:
        '800',

      marginTop:
        4,
    },


    selectionDescription: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      marginTop:
        spacing.xs,

      lineHeight:
        19,
    },


    selectionPrice: {
      ...typography.caption,

      color:
        colors.primary,

      marginTop:
        spacing.sm,

      fontWeight:
        '700',
    },


    selectionDuration: {
      ...typography.caption,

      color:
        colors.textSecondary,

      marginTop:
        4,
    },


    selectionCategory: {
      ...typography.caption,

      color:
        colors.textMuted,

      marginTop:
        4,
    },


    

    centerContainer: {
      flex: 1,

      alignItems:
        'center',

      justifyContent:
        'center',

      paddingHorizontal:
        spacing.xl,
    },


    loadingText: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      marginTop:
        spacing.md,
    },


    errorIcon: {
      fontSize: 42,

      marginBottom:
        spacing.md,
    },


    emptyIcon: {
      fontSize: 42,

      marginBottom:
        spacing.md,
    },


    errorTitle: {
      ...typography.h3,

      color:
        colors.text,

      textAlign:
        'center',
    },


    errorMessage: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      textAlign:
        'center',

      lineHeight:
        20,

      marginTop:
        spacing.sm,
    },


    retryButton: {
      marginTop:
        spacing.lg,

      minWidth: 140,

      height: 48,

      paddingHorizontal:
        spacing.lg,

      borderRadius:
        12,

      backgroundColor:
        colors.primary,

      alignItems:
        'center',

      justifyContent:
        'center',
    },


    retryButtonText: {
      ...typography.button,

      color:
        colors.white,
    },


    
    bottom: {
      position:
        'absolute',

      bottom:
        0,

      left:
        0,

      right:
        0,

      padding:
        spacing.lg,

      paddingBottom:
        spacing.lg,

      backgroundColor:
        colors.surface,

      borderTopWidth:
        1,

      borderTopColor:
        colors.border,
    },


    button: {
      height: 54,

      borderRadius:
        14,

      backgroundColor:
        colors.primary,

      alignItems:
        'center',

      justifyContent:
        'center',
    },


    disabledButton: {
      opacity:
        0.45,
    },


    buttonText: {
      ...typography.button,

      color:
        colors.white,
    },

  });


export default SelectServiceScreen;