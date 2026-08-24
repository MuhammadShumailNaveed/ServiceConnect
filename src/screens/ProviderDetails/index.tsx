import React, { useMemo } from 'react';

import { ActivityIndicator, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { useGetProviderByIdQuery, useGetProviderAvailabilityQuery, useGetProviderReviewsQuery, useGetProviderServicesQuery } from '../../api/endpoints/providerApi';
import ProviderHeader from '../../components/ProviderHeader';
import ProviderServiceCard from '../../components/ProviderServiceCard';
import ProviderReviewCard from '../../components/ProviderReviewCard';
import type { ProviderDetails, ProviderService, ProviderAvailability, ProviderReview } from '../../types/providers';
import { colors } from '../../themes/colors';
import { spacing } from '../../themes/spacing';
import { typography } from '../../themes/typography';
import type { RootStackParamList } from '../../navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type ProviderDetailsRouteProp = RouteProp<RootStackParamList, 'ProviderDetails'>;

const DAY_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

const displayTime = (value?: string) => {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
};

const ProviderDetailsScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ProviderDetailsRouteProp>();
  const { providerId } = route.params;

  const { data: rawProvider, isLoading: providerLoading, isError: providerError, refetch } = useGetProviderByIdQuery(providerId);
  const { data: services = [], isLoading: servicesLoading } = useGetProviderServicesQuery();
  const { data: availability = [] } = useGetProviderAvailabilityQuery(providerId);
  const { data: reviews = [] } = useGetProviderReviewsQuery(providerId);

  const provider = useMemo<ProviderDetails | undefined>(() => {
    if (!rawProvider) return undefined;
    const providerServices = services.filter(service => String((service as any).providerProfileId ?? '') === String(providerId));
    return {
      ...rawProvider,
      services: providerServices,
      reviews,
      availability,
    };
  }, [rawProvider, services, availability, reviews, providerId]);

  const handleBookProvider = () => {
    if (!provider || provider.services.length === 0) return;
    navigation.navigate('SelectService', { providerId: provider.id, providerName: provider.name });
  };

  const handleServicePress = (service: ProviderService) => {
    navigation.navigate('SelectService', { providerId: providerId, providerName: provider?.name ?? 'Service Provider', serviceId: service.id });
  };

  if (providerLoading || servicesLoading) {
    return <SafeAreaView style={styles.container}><View style={styles.centerContainer}><ActivityIndicator size="large" color={colors.primary} /><Text style={styles.loadingText}>Loading provider...</Text></View></SafeAreaView>;
  }

  if (providerError || !provider) {
    return <SafeAreaView style={styles.container}><View style={styles.centerContainer}><Text style={styles.errorIcon}>⚠️</Text><Text style={styles.errorTitle}>Provider unavailable</Text><Text style={styles.errorMessage}>We couldn't load this provider's information. Please check your connection and try again.</Text><TouchableOpacity style={styles.retryButton} onPress={() => refetch()}><Text style={styles.retryText}>Try Again</Text></TouchableOpacity></View></SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.navigationBar}><TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>‹</Text></TouchableOpacity><Text style={styles.navigationTitle}>Provider Details</Text><View style={styles.headerSpacer} /></View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <ProviderHeader provider={provider} />
        <View style={styles.infoSection}>
          {!!provider.description && <Text style={styles.description}>{provider.description}</Text>}
          {provider.experience !== undefined && <View style={styles.infoRow}><Text style={styles.infoIcon}>★</Text><View style={styles.infoContent}><Text style={styles.infoTitle}>Experience</Text><Text style={styles.infoText}>{provider.experience} years</Text></View></View>}
        </View>
        <View style={styles.section}><View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Services</Text><Text style={styles.sectionCount}>{provider.services.length} services</Text></View>{provider.services.length ? provider.services.map(service => <ProviderServiceCard key={service.id} service={service} onPress={handleServicePress} />) : <View style={styles.emptySection}><Text style={styles.emptyText}>No services available for this provider.</Text></View>}</View>
        <View style={styles.section}><Text style={styles.sectionTitle}>Availability</Text><View style={styles.availabilityCard}>{availability.length ? availability.map(day => <View key={String((day as any).id ?? `${day.day}-${day.startTime}`)} style={styles.dayRow}><Text style={styles.dayName}>{day.day}</Text>{day.isAvailable ? <Text style={styles.available}>{displayTime(day.startTime)} - {displayTime(day.endTime)}</Text> : <Text style={styles.unavailable}>Closed</Text>}</View>) : <Text style={styles.emptyText}>No availability information available.</Text>}</View></View>
        <View style={styles.section}><View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Reviews</Text><Text style={styles.sectionCount}>{provider.reviewCount ?? reviews.length}</Text></View>{reviews.length ? reviews.slice(0,5).map(review => <ProviderReviewCard key={review.id} review={review} />) : <View style={styles.emptySection}><Text style={styles.emptyText}>No reviews yet.</Text></View>}</View>
      </ScrollView>
      <View style={styles.bottomContainer}><View style={styles.priceContainer}><Text style={styles.startingText}>Starting from</Text><Text style={styles.price}>${provider.hourlyRate ?? 0}/hr</Text></View><TouchableOpacity style={[styles.bookButton, provider.services.length === 0 && styles.disabledButton]} onPress={handleBookProvider} disabled={provider.services.length === 0} activeOpacity={0.85}><Text style={styles.bookButtonText}>Book Now</Text></TouchableOpacity></View>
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


    navigationBar: {
      height: 58,

      flexDirection:
        'row',

      alignItems:
        'center',

      justifyContent:
        'space-between',

      paddingHorizontal:
        spacing.md,

      borderBottomWidth:
        1,

      borderBottomColor:
        colors.border,

      backgroundColor:
        colors.background,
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

      lineHeight: 38,

      color:
        colors.text,

      fontWeight:
        '300',
    },


    navigationTitle: {
      ...typography.bodyMedium,

      color:
        colors.text,

      fontWeight:
        '700',
    },


    headerSpacer: {
      width: 40,
    },


    infoSection: {
      padding:
        spacing.lg,
    },


    description: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      lineHeight:
        21,

      marginBottom:
        spacing.md,
    },


    infoRow: {
      flexDirection:
        'row',

      alignItems:
        'center',
    },


    infoIcon: {
      fontSize: 22,

      marginRight:
        spacing.md,
    },


    infoContent: {
      flex: 1,
    },


    infoTitle: {
      ...typography.caption,

      color:
        colors.textSecondary,

      fontWeight:
        '700',
    },


    infoText: {
      ...typography.bodySmall,

      color:
        colors.text,

      fontWeight:
        '600',

      marginTop:
        2,
    },


    section: {
      paddingHorizontal:
        spacing.lg,

      paddingVertical:
        spacing.md,
    },


    sectionHeader: {
      flexDirection:
        'row',

      alignItems:
        'center',

      justifyContent:
        'space-between',

      marginBottom:
        spacing.md,
    },


    sectionTitle: {
      ...typography.h3,

      color:
        colors.text,
    },


    sectionCount: {
      ...typography.caption,

      color:
        colors.textSecondary,
    },


    availabilityCard: {
      padding:
        spacing.md,

      borderRadius:
        14,

      backgroundColor:
        colors.surface,

      borderWidth:
        1,

      borderColor:
        colors.border,
    },


    dayRow: {
      flexDirection:
        'row',

      alignItems:
        'center',

      justifyContent:
        'space-between',

      paddingVertical:
        spacing.sm,
    },


    dayName: {
      ...typography.bodySmall,

      color:
        colors.text,

      fontWeight:
        '600',
    },


    available: {
      ...typography.caption,

      color:
        colors.success,

      fontWeight:
        '600',
    },


    unavailable: {
      ...typography.caption,

      color:
        colors.textMuted,
    },


    emptySection: {
      padding:
        spacing.lg,

      borderRadius:
        14,

      backgroundColor:
        colors.surface,

      borderWidth:
        1,

      borderColor:
        colors.border,
    },


    emptyText: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      textAlign:
        'center',
    },


    bottomContainer: {
      position:
        'absolute',

      left: 0,

      right: 0,

      bottom: 0,

      minHeight:
        82,

      backgroundColor:
        colors.surface,

      borderTopWidth:
        1,

      borderTopColor:
        colors.border,

      paddingHorizontal:
        spacing.lg,

      paddingVertical:
        spacing.md,

      flexDirection:
        'row',

      alignItems:
        'center',

      justifyContent:
        'space-between',
    },


    priceContainer: {
      flex: 1,
    },


    startingText: {
      ...typography.caption,

      color:
        colors.textSecondary,
    },


    price: {
      ...typography.h3,

      color:
        colors.text,

      marginTop:
        2,
    },


    bookButton: {
      height: 52,

      paddingHorizontal:
        spacing.xxl,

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
        0.5,
    },


    bookButtonText: {
      ...typography.button,

      color:
        colors.white,
    },


    centerContainer: {
      flex: 1,

      justifyContent:
        'center',

      alignItems:
        'center',

      padding:
        spacing.xxl,
    },


    loadingText: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      marginTop:
        spacing.md,
    },


    errorIcon: {
      fontSize: 44,
    },


    errorTitle: {
      ...typography.h3,

      color:
        colors.text,

      marginTop:
        spacing.lg,
    },


    errorMessage: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      textAlign:
        'center',

      marginTop:
        spacing.sm,

      maxWidth:
        300,
    },


    retryButton: {
      marginTop:
        spacing.xl,

      backgroundColor:
        colors.primary,

      paddingHorizontal:
        spacing.xxl,

      paddingVertical:
        spacing.md,

      borderRadius:
        12,
    },


    retryText: {
      ...typography.button,

      color:
        colors.white,
    },

  });


export default ProviderDetailsScreen;