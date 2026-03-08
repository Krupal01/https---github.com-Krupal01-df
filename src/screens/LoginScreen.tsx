import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import {
  Colors,
  FontSize,
  Spacing,
  LayoutSize,
  Radius,
} from '../constants/theme';
import { Images } from '../assets/images';
import { t } from 'i18next';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import MainToolbarNew from '../component/MainToolbarNew';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');

  const captchaValue = '482913'; // example captcha

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.primaryLight }}>
    <ImageBackground
      source={Images.icLoginBg}
      style={styles.container}
      resizeMode="cover"
    >
      <MainToolbarNew
        title="Login"
        showBack = {true}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Image
          source={Images.icLogoWhiteBackground}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>{t('app_name_title')}</Text>

        <Text style={styles.subTitle}>{t('txtFisheries')}</Text>

        <Text style={styles.subTitle}>{t('txtadministration')}</Text>

        {/* Username */}
        <TextInput
          style={styles.input}
          placeholder={t('hint_user_name')}
          placeholderTextColor={Colors.black}
          value={username}
          maxLength={12}
          onChangeText={setUsername}
        />

        {/* Password */}
        <TextInput
          style={styles.input}
          placeholder={t('login_password')}
          placeholderTextColor={Colors.black}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* CAPTCHA Row */}
        <View style={styles.captchaRow}>
          {/* Captcha Display */}
          <View style={styles.captchaBox}>
            <Text style={styles.captchaText}>{captchaValue}</Text>
          </View>

          {/* Captcha Input */}
          <TextInput
            style={styles.captchaInput}
            placeholder={t('login_enter_captcha')}
            placeholderTextColor={Colors.black}
            keyboardType="numeric"
            value={captchaInput}
            maxLength={6}
            onChangeText={setCaptchaInput}
          />
        </View>

        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotContainer} onPress={()=>navigation.navigate('ForgotPassword')}>
          <Text style={styles.forgotText}>{t('forgotpassword')}</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Image
            source={Images.loginBtnImg}
            style={styles.loginBg}
            resizeMode="stretch"
          />
          <Text style={styles.loginText}>{t('nav_login_comman')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    padding: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    height: LayoutSize.mediumLogoHeight,
  },

  title: {
    fontSize: 38,
    color: Colors.white,
    fontFamily: 'titania_regular',
  },

  subTitle: {
    fontSize: 21,
    color: Colors.white,
    fontFamily: 'HERO',
  },

  input: {
    width: '100%',
    backgroundColor: Colors.white,
    padding: Spacing.inner,
    borderRadius: Radius.md,
    marginTop: Spacing.lg,
    fontSize: FontSize.lg,
    color: Colors.black,
  },

  captchaRow: {
    flexDirection: 'row',
    marginTop: Spacing.lg,
    width: '100%',
  },

  captchaBox: {
    flex: 1,
    backgroundColor: Colors.gray3,
    padding: Spacing.inner,
    marginRight: Spacing.sm,
    borderRadius: Radius.md,
    justifyContent: 'center',
  },

  captchaText: {
    fontSize: FontSize.big,
    color: Colors.primaryDark,
    fontWeight: 'bold',
  },

  captchaInput: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: Spacing.inner,
    borderRadius: Radius.md,
    fontSize: FontSize.lg,
    color: Colors.black,
  },

  forgotContainer: {
    width: '100%',
    alignItems: 'flex-end',
    marginTop: Spacing.md,
  },

  forgotText: {
    color: Colors.white,
    fontSize: FontSize.lg,
  },

  loginButton: {
    width: '100%',
    height: LayoutSize.buttonHeight + 10,
    marginTop: Spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loginBg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  loginText: {
    color: Colors.white,
    fontSize: FontSize.big,
  },
});
