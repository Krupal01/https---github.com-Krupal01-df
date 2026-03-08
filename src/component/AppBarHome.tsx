import React from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
  ImageSourcePropType,
} from 'react-native';
import { Colors, FontSize, LayoutSize, Radius, Spacing } from '../constants/theme'; // adjust path as needed

// ─── Props ────────────────────────────────────────────────────────────────────
interface AppBarHomeProps {
  /** Toolbar title text (default: 'DASHBOARD') */
  title?: string;
  /** Show home/menu icon on the right — matches android:visibility="visible" (default: true) */
  showHomeIcon?: boolean;
  /** Show Login button on the right — matches android:visibility="gone" (default: false) */
  showLoginBtn?: boolean;
  /** Called when hamburger icon is pressed — opens drawer */
  onMenuPress?: () => void;
  /** Called when home icon is pressed */
  onHomePress?: () => void;
  /** Called when login button is pressed */
  onLoginPress?: () => void;
  /** Image source for home_menu icon (@mipmap/home_menu) */
  homeMenuImage?: ImageSourcePropType;
  /** Image source for login button background (@mipmap/login_btn_img) */
  loginBtnImage?: ImageSourcePropType;
}

// ─── Component ────────────────────────────────────────────────────────────────
const AppBarHome: React.FC<AppBarHomeProps> = ({
  title = 'DASHBOARD',
  showHomeIcon = true,
  showLoginBtn = false,
  onMenuPress,
  onHomePress,
  onLoginPress,
  homeMenuImage,
  loginBtnImage,
}) => {
  return (
    <View style={styles.appBarContainer}>
      {/* Status bar tint matches colorPrimaryDark */}
      <StatusBar
        backgroundColor={Colors.primaryDark}
        barStyle="light-content"
      />

      {/* Toolbar */}
      <View style={styles.toolbar}>

        {/* Left: Hamburger — triggers drawer (matches AppBarLayout + Toolbar) */}
        <TouchableOpacity
          style={styles.navIconBtn}
          onPress={onMenuPress}
          activeOpacity={0.7}
          accessibilityLabel="Open navigation menu"
        >
          <View style={styles.hamburgerLine} />
          <View style={[styles.hamburgerLine, styles.hamburgerLineMiddle]} />
          <View style={styles.hamburgerLine} />
        </TouchableOpacity>

        {/* Center: toolbar_title */}
        <Text style={styles.toolbarTitle} numberOfLines={1}>
          {title}
        </Text>

        {/* Right: imageView_home (@mipmap/home_menu) — visibility="visible" */}
        {showHomeIcon && (
          <TouchableOpacity
            style={styles.homeIconBtn}
            onPress={onHomePress}
            activeOpacity={0.7}
            accessibilityLabel="Home"
          >
            {homeMenuImage ? (
              <Image
                source={homeMenuImage}
                style={styles.homeMenuImage}
                resizeMode="contain"
              />
            ) : (
              <View style={styles.homeMenuFallback}>
                <Text style={styles.homeMenuFallbackText}>🏠</Text>
              </View>
            )}
          </TouchableOpacity>
        )}

        {/* Right: imageView_login (@mipmap/login_btn_img) — visibility="gone" */}
        {showLoginBtn && (
          <TouchableOpacity
            style={[styles.loginBtn, loginBtnImage ? styles.loginBtnWithImage : undefined]}
            onPress={onLoginPress}
            activeOpacity={0.8}
            accessibilityLabel="Login"
          >
            {loginBtnImage ? (
              <ImageBackground
                source={loginBtnImage}
                style={styles.loginBtnBg}
                resizeMode="stretch"
              >
                <Text style={styles.loginBtnText}>Login</Text>
              </ImageBackground>
            ) : (
              <Text style={styles.loginBtnText}>Login</Text>
            )}
          </TouchableOpacity>
        )}

      </View>
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  appBarContainer: {
    backgroundColor: Colors.primary,
    elevation: 4,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: LayoutSize.toolbarHeight,       // 56
    paddingHorizontal: Spacing.md,          // 10
    backgroundColor: Colors.primary,
  },

  // ── Hamburger ─────────────────────────────────────────────────────────────
  navIconBtn: {
    width: 40,
    height: LayoutSize.toolbarHeight,
    justifyContent: 'center',
    paddingHorizontal: Spacing.verySmall,   // 4
  },
  hamburgerLine: {
    width: 22,
    height: 2,
    backgroundColor: Colors.white,
    borderRadius: Radius.sm,               // 4
    marginVertical: 2,
  },
  hamburgerLineMiddle: {
    width: 16,
  },

  // ── toolbar_title ─────────────────────────────────────────────────────────
  toolbarTitle: {
    flex: 1,
    color: Colors.white,
    fontSize: FontSize.xl,                  // 17 → matches android:textSize="17sp"
    fontWeight: 'bold',                     // textStyle="bold"
    marginLeft: Spacing.sm,                 // 8
  },

  // ── imageView_home ────────────────────────────────────────────────────────
  homeIconBtn: {
    padding: Spacing.md,                    // 10 → matches android:padding="10dp"
    height: LayoutSize.toolbarHeight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeMenuImage: {
    width: 28,
    height: 28,
  },
  homeMenuFallback: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeMenuFallbackText: {
    fontSize: 20,
  },

  // ── imageView_login ───────────────────────────────────────────────────────
  loginBtn: {
    width: 70,                              // layout_width="70dp"
    height: 27,                             // layout_height="27dp"
    marginEnd: 17,                          // layout_marginEnd="17dp"
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.sm,               // 4
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginBtnWithImage: {
    backgroundColor: Colors.transparent,
    overflow: 'hidden',
  },
  loginBtnBg: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginBtnText: {
    color: Colors.white,
    fontSize: FontSize.xl,                  // extra_large_text_size → 17
    fontWeight: '600',
    // textAllCaps="false" → no textTransform needed in RN (default is none)
  },
});

export default AppBarHome;

// ─── Usage ────────────────────────────────────────────────────────────────────
/*
// Guest user (GuestUserActivity — showHomeIcon visible, Login gone)
<AppBarHome
  title="DASHBOARD"
  showHomeIcon={true}
  showLoginBtn={false}
  homeMenuImage={require('../assets/mipmap/home_menu.png')}
  onMenuPress={() => navigation.openDrawer()}
  onHomePress={() => navigation.navigate('Home')}
/>

// Logged-in user (flip visibility)
<AppBarHome
  title="DASHBOARD"
  showHomeIcon={false}
  showLoginBtn={true}
  loginBtnImage={require('../assets/mipmap/login_btn_img.png')}
  onMenuPress={() => navigation.openDrawer()}
  onLoginPress={() => navigation.navigate('Login')}
/>
*/