import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import {Images} from '../assets/images';
import {Colors, Spacing, FontSize} from '../constants/theme';

interface Props {
  profileImage?: any;
  name: string;
  licence?: string;
  boatName?: string;
  loading?: boolean;
  onProfilePress?: () => void;
  onCameraPress?: () => void;
}

const DrawerHeaderProfile: React.FC<Props> = ({
  profileImage,
  name,
  licence,
  boatName,
  loading,
  onProfilePress,
  onCameraPress,
}) => {
  return (
    <ImageBackground
      source={Images.menuHeaderBg}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Profile Section */}
      <View style={styles.profileWrapper}>
        <View style={styles.profileImageContainer}>
          <Image
            source={profileImage || Images.noImage}
            style={styles.profileImage}
          />

          {loading && (
            <ActivityIndicator
              style={styles.loader}
              size="large"
              color="#FF4081"
            />
          )}

          <TouchableOpacity
            onPress={onCameraPress}
            style={styles.cameraIconContainer}
          >
            <Image source={Images.cameraIcon} style={styles.cameraIcon} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom overlay */}
      <View style={styles.bottomSection}>
        <View style={styles.overlay} />

        <TouchableOpacity
          style={styles.viewProfileIconContainer}
          onPress={onProfilePress}
        >
          <Image source={Images.icEyeWhite} style={styles.viewProfileIcon} />
        </TouchableOpacity>

        <View style={styles.profileTextContainer}>
          <Text style={styles.name}>{name}</Text>

          {boatName ? (
            <Text style={styles.boatName}>{boatName}</Text>
          ) : null}

          {licence ? (
            <Text style={styles.licence}>{licence}</Text>
          ) : null}
        </View>
      </View>
    </ImageBackground>
  );
};

export default DrawerHeaderProfile;

const styles = StyleSheet.create({
  container: {
    height: 192,
    justifyContent: 'space-between',
  },

  profileWrapper: {
    paddingLeft: Spacing.lg,
    paddingTop: Spacing.lg,
  },

  profileImageContainer: {
    width: 100,
    height: 100,
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  loader: {
    position: 'absolute',
    alignSelf: 'center',
    top: 30,
  },

  cameraIconContainer: {
    position: 'absolute',
    bottom: -4,
    right: -6,
  },

  cameraIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },

  bottomSection: {
    height: 60,
    justifyContent: 'center',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'black',
    opacity: 0.4,
  },

  viewProfileIconContainer: {
    position: 'absolute',
    right: 10,
    top: 15,
  },

  viewProfileIcon: {
    width: 26,
    height: 26,
  },

  profileTextContainer: {
    paddingLeft: Spacing.lg,
    paddingRight: 60,
  },

  name: {
    color: Colors.white,
    fontSize: FontSize.big,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },

  boatName: {
    color: Colors.white,
    fontSize: FontSize.lg,
    fontWeight: 'bold',
  },

  licence: {
    color: Colors.white,
    fontSize: FontSize.lg,
  },
});

{/* 
<DrawerHeaderProfile
  name="Zankar Moin"
  licence="License No AA123123"
  boatName="BoatName"
  onProfilePress={() => navigation.navigate('Profile')}
  onCameraPress={() => console.log('Change photo')}
/> 
*/}
