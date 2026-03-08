import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';

import {Colors, FontSize, Spacing, LayoutSize} from '../constants/theme';
import {Images} from '../assets/images';

import MainToolbarNew from '../component/MainToolbarNew';
import AppTextField from '../component/AppTextField';
import AppButton from '../component/AppButton';

import {t} from 'i18next';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { SafeAreaView } from 'react-native-safe-area-context';


const ForgotPasswordScreen: React.FC = () => {
  const [email, setEmail] = useState('');
   const navigation =
      useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const onSubmit = () => {
    console.log('submit forgot password', email);
  };

  return (
     <SafeAreaView style={{ flex: 1, backgroundColor: Colors.primaryLight }}>
    <ImageBackground
      source={Images.icLoginBg}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Toolbar */}
      <MainToolbarNew
        title={t('forgotpassword_title')}
        showBack
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.content}>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >

          {/* Logo */}
          <Image
            source={Images.icLogoWhiteBackground}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* Title */}
          <Text style={styles.title}>
            {t('app_name_title')}
          </Text>

          <Text style={styles.subTitle}>
            {t('txtFisheries')}
          </Text>

          <Text style={styles.desc}>
            {t('txtadministration')}
          </Text>

          {/* Hint text */}
          <Text style={styles.hint}>
            {t('txtforgothint')}
          </Text>

          {/* Email Input */}
          <AppTextField
            placeholder={t('hint_user_name')}
            value={email}
            onChangeText={setEmail}
            maxLength={12}
          />

          {/* Submit Button */}
          <AppButton
            title={t('submit')}
            onPress={onSubmit}
            style={{marginTop: Spacing.lg}}
          />

        </ScrollView>

        {/* New Register button (hidden in XML) */}
        {/* You can enable later if needed */}

      </View>

    </ImageBackground>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },

  logo: {
    height: LayoutSize.mediumLogoHeight,
  },

  title: {
    fontSize: 35,
    color: Colors.white,
    fontFamily: 'titania_regular',
    textAlign: 'center',
  },

  subTitle: {
    fontSize: 21,
    color: Colors.white,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  desc: {
    fontSize: FontSize.md,
    color: Colors.white,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  hint: {
    marginTop: Spacing.xl,
    fontSize: FontSize.lg,
    color: Colors.white,
    textAlign: 'center',
  },
});