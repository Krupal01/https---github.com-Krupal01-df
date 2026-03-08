import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  StatusBar,
} from 'react-native';

import { Colors, FontSize, Spacing, LayoutSize } from '../constants/theme';
import { Images } from '../assets/images';
import { t } from 'i18next';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';

const SplashScreen: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('GuestArea');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <ImageBackground
        source={Images.icSplashDiuSagar2}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.content}>
          <Image
            source={Images.icLogo2}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.txt_diu_sagar}>{t('app_name_title')}</Text>

          <Text style={styles.txtFisheries}>{t('txtFisheries')}</Text>

          <Text style={styles.txtadministration}>{t('txtadministration')}</Text>
        </View>
      </ImageBackground>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  background: {
    flex: 1,
  },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: Spacing.xl,
  },

  logo: {
    height: LayoutSize.logoHeight,
    marginTop: Spacing.md,
  },

  txt_diu_sagar: {
    fontSize: 36,
    color: Colors.black,
    fontFamily: 'titania_regular',
  },

  txtFisheries: {
    fontSize: FontSize.subTitle,
    fontWeight: 'bold',
    color: Colors.splashText,
    textTransform: 'uppercase',
    fontFamily: 'HERO',
  },

  txtadministration: {
    fontSize: FontSize.xxl,
    fontWeight: 'bold',
    color: Colors.splashText,
    fontFamily: 'HERO',
  },
});
