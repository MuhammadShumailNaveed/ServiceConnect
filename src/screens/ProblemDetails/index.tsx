import React, {
  useState,
} from 'react';

import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';

import {
  useNavigation,
} from '@react-navigation/native';

import {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  RootStackParamList,
} from '../../navigation/RootNavigator';

import {
  RootState,
} from '../../store/store';

import {
  addAttachment,
  removeAttachment,
  setProblemDetails,
} from '../../store/bookingSlice';

import {
  BookingAttachment,
} from '../../types/bookings';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

type Navigation =
  NativeStackNavigationProp<
    RootStackParamList
  >;

const MAX_ATTACHMENTS = 5;

const ProblemDetailsScreen =
  () => {
    const navigation =
      useNavigation<Navigation>();

    const dispatch =
      useDispatch();

    const booking =
      useSelector(
        (
          state: RootState,
        ) => state.booking,
      );

    const [
      problemDescription,
      setProblemDescription,
    ] = useState(
      booking.problemDescription,
    );

    const [
      additionalInstructions,
      setAdditionalInstructions,
    ] = useState(
      booking.additionalInstructions,
    );

    const [
      submitting,
      setSubmitting,
    ] = useState(false);

    const [
      error,
      setError,
    ] = useState('');

    const chooseImageSource =
      () => {
        Alert.alert(
          'Add Photos',
          'Choose how you want to add photos.',
          [
            {
              text: 'Camera',
              onPress:
                openCamera,
            },
            {
              text: 'Gallery',
              onPress:
                openGallery,
            },
            {
              text: 'Cancel',
              style:
                'cancel',
            },
          ],
        );
      };

    const openCamera =
      async () => {
        if (
          booking.attachments
            .length >=
          MAX_ATTACHMENTS
        ) {
          Alert.alert(
            'Maximum Photos',
            `You can upload up to ${MAX_ATTACHMENTS} photos.`,
          );

          return;
        }

        const result =
          await launchCamera({
            mediaType:
              'photo',

            quality:
              0.8,

            maxWidth:
              1600,

            maxHeight:
              1600,

            saveToPhotos:
              false,
          });

        if (
          result.didCancel
        ) {
          return;
        }

        if (
          result.errorCode
        ) {
          Alert.alert(
            'Camera Error',
            result.errorMessage ??
              'Unable to open the camera.',
          );

          return;
        }

        const asset =
          result.assets?.[0];

        if (!asset?.uri) {
          return;
        }

        addImage(asset);
      };

    const openGallery =
      async () => {
        const remaining =
          MAX_ATTACHMENTS -
          booking.attachments
            .length;

        if (
          remaining <= 0
        ) {
          Alert.alert(
            'Maximum Photos',
            `You can upload up to ${MAX_ATTACHMENTS} photos.`,
          );

          return;
        }

        const result =
          await launchImageLibrary({
            mediaType:
              'photo',

            selectionLimit:
              remaining,

            quality:
              0.8,

            maxWidth:
              1600,

            maxHeight:
              1600,
          });

        if (
          result.didCancel
        ) {
          return;
        }

        if (
          result.errorCode
        ) {
          Alert.alert(
            'Gallery Error',
            result.errorMessage ??
              'Unable to open the gallery.',
          );

          return;
        }

        const assets =
          result.assets ?? [];

        assets.forEach(
          asset => {
            if (asset.uri) {
              addImage(asset);
            }
          },
        );
      };

    const addImage = (
      asset: {
        uri?: string;
        fileName?: string;
        type?: string;
        fileSize?: number;
      },
    ) => {
      if (!asset.uri) {
        return;
      }

      if (
        booking.attachments
          .length >=
        MAX_ATTACHMENTS
      ) {
        return;
      }

      const attachment:
        BookingAttachment = {
        id:
          `${Date.now()}_${Math.random()
            .toString(36)
            .slice(2)}`,

        uri:
          asset.uri,

        fileName:
          asset.fileName,

        type:
          asset.type,

        fileSize:
          asset.fileSize,
      };

      dispatch(
        addAttachment(
          attachment,
        ),
      );
    };

    const removeImage =
      (id: string) => {
        dispatch(
          removeAttachment(id),
        );
      };

    const handleContinue =
      () => {
        const description =
          problemDescription.trim();

        if (!description) {
          setError(
            'Please describe the problem before continuing.',
          );

          return;
        }

        if (
          description.length <
          10
        ) {
          setError(
            'Please provide a little more detail about the problem.',
          );

          return;
        }

        setError('');
        setSubmitting(true);

        dispatch(
          setProblemDetails({
            problemDescription:
              description,

            additionalInstructions:
              additionalInstructions.trim(),
          }),
        );

        setSubmitting(false);

        navigation.navigate(
          'BookingSummary',
        );
      };

    return (
      <SafeAreaView
        style={styles.container}
      >
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={
            Platform.OS ===
            'ios'
              ? 'padding'
              : undefined
          }
        >
          <View
            style={styles.header}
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
                styles.headerTitle
              }
            >
              Problem Details
            </Text>

            <View
              style={
                styles.headerPlaceholder
              }
            />
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={
              false
            }
            contentContainerStyle={
              styles.content
            }
          >
            <View
              style={
                styles.progressContainer
              }
            >
              <View
                style={
                  styles.progressBackground
                }
              >
                <View
                  style={
                    styles.progress
                  }
                />
              </View>

              <Text
                style={
                  styles.progressText
                }
              >
                Tell us what you need
              </Text>
            </View>

            <Text
              style={
                styles.title
              }
            >
              What's the problem?
            </Text>

            <Text
              style={
                styles.subtitle
              }
            >
              Give the service provider
              enough information to
              understand what needs to
              be done.
            </Text>

            <Text
              style={
                styles.label
              }
            >
              Problem Description
              <Text
                style={
                  styles.required
                }
              >
                {' '}*
              </Text>
            </Text>

            <TextInput
              value={
                problemDescription
              }
              onChangeText={text => {
                setProblemDescription(
                  text,
                );
                setError('');
              }}
              placeholder="Example: My kitchen sink is leaking from underneath..."
              placeholderTextColor={
                colors.textMuted
              }
              multiline
              textAlignVertical="top"
              maxLength={1000}
              style={
                styles.descriptionInput
              }
            />

            <View
              style={
                styles.characterRow
              }
            >
              <Text
                style={
                  styles.helperText
                }
              >
                Be as specific as possible.
              </Text>

              <Text
                style={
                  styles.characterCount
                }
              >
                {
                  problemDescription.length
                }
                /1000
              </Text>
            </View>

            <Text
              style={
                styles.label
              }
            >
              Additional Instructions
            </Text>

            <TextInput
              value={
                additionalInstructions
              }
              onChangeText={
                setAdditionalInstructions
              }
              placeholder="Anything else the provider should know?"
              placeholderTextColor={
                colors.textMuted
              }
              multiline
              textAlignVertical="top"
              maxLength={500}
              style={
                styles.instructionsInput
              }
            />

            <View
              style={
                styles.photoHeader
              }
            >
              <View
                style={
                  styles.photoHeaderText
                }
              >
                <Text
                  style={
                    styles.label
                  }
                >
                  Add Photos
                </Text>

                <Text
                  style={
                    styles.photoHint
                  }
                >
                  Photos help providers
                  understand the problem.
                </Text>
              </View>

              <Text
                style={
                  styles.photoCount
                }
              >
                {
                  booking.attachments
                    .length
                }/{MAX_ATTACHMENTS}
              </Text>
            </View>

            {booking.attachments
              .length > 0 && (
              <View
                style={
                  styles.previewGrid
                }
              >
                {booking.attachments.map(
                  attachment => (
                    <View
                      key={
                        attachment.id
                      }
                      style={
                        styles.previewContainer
                      }
                    >
                      <Image
                        source={{
                          uri:
                            attachment.uri,
                        }}
                        style={
                          styles.preview
                        }
                      />

                      <TouchableOpacity
                        activeOpacity={
                          0.8
                        }
                        onPress={() =>
                          removeImage(
                            attachment.id,
                          )
                        }
                        style={
                          styles.removeButton
                        }
                      >
                        <Text
                          style={
                            styles.removeText
                          }
                        >
                          ×
                        </Text>
                      </TouchableOpacity>
                    </View>
                  ),
                )}
              </View>
            )}

            {booking.attachments
              .length <
              MAX_ATTACHMENTS && (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={
                  chooseImageSource
                }
                style={
                  styles.addPhotoButton
                }
              >
                <View
                  style={
                    styles.cameraIconContainer
                  }
                >
                  <Text
                    style={
                      styles.cameraIcon
                    }
                  >
                    +
                  </Text>
                </View>

                <View>
                  <Text
                    style={
                      styles.addPhotoTitle
                    }
                  >
                    Add Photos
                  </Text>

                  <Text
                    style={
                      styles.addPhotoSubtitle
                    }
                  >
                    Camera or gallery
                  </Text>
                </View>
              </TouchableOpacity>
            )}

            <View
              style={
                styles.infoBox
              }
            >
              <Text
                style={
                  styles.infoIcon
                }
              >
                ⓘ
              </Text>

              <Text
                style={
                  styles.infoText
                }
              >
                Your photos will only be
                shared with the service
                provider assigned to this
                booking.
              </Text>
            </View>

            {error ? (
              <Text
                style={
                  styles.error
                }
              >
                {error}
              </Text>
            ) : null}

            <TouchableOpacity
              activeOpacity={0.8}
              disabled={
                submitting
              }
              onPress={
                handleContinue
              }
              style={[
                styles.continueButton,
                submitting &&
                  styles.disabledButton,
              ]}
            >
              <Text
                style={
                  styles.continueText
                }
              >
                {submitting
                  ? 'Please wait...'
                  : 'Continue'}
              </Text>

              {!submitting && (
                <Text
                  style={
                    styles.continueArrow
                  }
                >
                  →
                </Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  };

const styles =
  StyleSheet.create({
    flex: {
      flex: 1,
    },

    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    header: {
      height: 58,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
      paddingHorizontal:
        spacing.md,
      backgroundColor:
        colors.surface,
      borderBottomWidth: 1,
      borderBottomColor:
        colors.border,
    },

    backButton: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
    },

    backIcon: {
      fontSize: 38,
      color: colors.text,
      lineHeight: 40,
    },

    headerTitle: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '800',
    },

    headerPlaceholder: {
      width: 40,
    },

    content: {
      padding: spacing.lg,
      paddingBottom:
        spacing.xl * 2,
    },

    progressContainer: {
      marginBottom:
        spacing.xl,
    },

    progressBackground: {
      height: 5,
      borderRadius: 5,
      backgroundColor:
        '#E5E7E9',
      overflow: 'hidden',
    },

    progress: {
      width: '75%',
      height: 5,
      borderRadius: 5,
      backgroundColor:
        colors.primary,
    },

    progressText: {
      ...typography.caption,
      color:
        colors.textSecondary,
      marginTop: spacing.xs,
    },

    title: {
      ...typography.h2,
      color: colors.text,
      fontWeight: '800',
    },

    subtitle: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      lineHeight: 20,
      marginTop: spacing.xs,
      marginBottom:
        spacing.xl,
    },

    label: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '800',
      marginBottom:
        spacing.xs,
    },

    required: {
      color: '#C62828',
    },

    descriptionInput: {
      minHeight: 145,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 14,
      backgroundColor:
        colors.surface,
      color: colors.text,
      paddingHorizontal:
        spacing.md,
      paddingVertical:
        spacing.md,
      fontSize: 14,
      lineHeight: 21,
    },

    characterRow: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      marginTop: 5,
      marginBottom:
        spacing.lg,
    },

    helperText: {
      ...typography.caption,
      color:
        colors.textSecondary,
    },

    characterCount: {
      ...typography.caption,
      color:
        colors.textSecondary,
    },

    instructionsInput: {
      minHeight: 100,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 14,
      backgroundColor:
        colors.surface,
      color: colors.text,
      paddingHorizontal:
        spacing.md,
      paddingVertical:
        spacing.md,
      fontSize: 14,
      lineHeight: 21,
      marginBottom:
        spacing.lg,
    },

    photoHeader: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent:
        'space-between',
    },

    photoHeaderText: {
      flex: 1,
    },

    photoHint: {
      ...typography.caption,
      color:
        colors.textSecondary,
      marginBottom:
        spacing.md,
    },

    photoCount: {
      ...typography.caption,
      color:
        colors.primary,
      fontWeight: '800',
      marginBottom:
        spacing.md,
    },

    previewGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom:
        spacing.sm,
    },

    previewContainer: {
      width: 100,
      height: 100,
      marginRight: 10,
      marginBottom: 10,
      position: 'relative',
    },

    preview: {
      width: 100,
      height: 100,
      borderRadius: 14,
      backgroundColor:
        '#F2F2F2',
    },

    removeButton: {
      position: 'absolute',
      right: -7,
      top: -7,
      width: 25,
      height: 25,
      borderRadius: 13,
      backgroundColor:
        '#222222',
      alignItems: 'center',
      justifyContent: 'center',
    },

    removeText: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: '700',
      lineHeight: 20,
    },

    addPhotoButton: {
      minHeight: 72,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 14,
      borderStyle: 'dashed',
      backgroundColor:
        colors.surface,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal:
        spacing.md,
      marginBottom:
        spacing.md,
    },

    cameraIconContainer: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor:
        '#EAF8FA',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight:
        spacing.md,
    },

    cameraIcon: {
      fontSize: 28,
      color: colors.primary,
      fontWeight: '300',
    },

    addPhotoTitle: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '800',
    },

    addPhotoSubtitle: {
      ...typography.caption,
      color:
        colors.textSecondary,
      marginTop: 2,
    },

    infoBox: {
      flexDirection: 'row',
      padding: spacing.md,
      borderRadius: 12,
      backgroundColor:
        '#F1F8FA',
      marginTop: spacing.sm,
    },

    infoIcon: {
      color: colors.primary,
      fontSize: 18,
      marginRight: spacing.sm,
    },

    infoText: {
      flex: 1,
      ...typography.caption,
      color:
        colors.textSecondary,
      lineHeight: 18,
    },

    error: {
      ...typography.bodySmall,
      color: '#C62828',
      marginTop: spacing.md,
    },

    continueButton: {
      minHeight: 54,
      borderRadius: 14,
      backgroundColor:
        colors.primary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: spacing.xl,
    },

    disabledButton: {
      opacity: 0.6,
    },

    continueText: {
      ...typography.button,
      color: colors.white,
    },

    continueArrow: {
      color: colors.white,
      fontSize: 22,
      marginLeft: spacing.sm,
    },
  });

export default ProblemDetailsScreen;