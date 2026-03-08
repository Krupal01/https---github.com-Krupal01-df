import React from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ImageSourcePropType,
  SafeAreaView,
} from 'react-native';
import { Colors, FontSize, Spacing, LayoutSize, Radius } from '../../constants/theme'; // adjust path as needed

// ─── Types ────────────────────────────────────────────────────────────────────
export interface DrawerMenuItem {
  id: string;
  title: string;
  icon?: ImageSourcePropType;
}

interface DrawerViewGuestProps {
  /** Called when any menu item is pressed, receives item id */
  onMenuItemPress?: (id: string) => void;
  /** Custom image sources — pass require('../assets/...') for each */
  images?: {
    menuHeaderBg?: ImageSourcePropType;   // nav_header background (@mipmap/menu_header_bg)
    logo?: ImageSourcePropType;           // ic_logo_white_background
    homeMenu?: ImageSourcePropType;       // home_menu
    fishingZone?: ImageSourcePropType;    // ic_dr_fishingzone
    weather?: ImageSourcePropType;        // ic_dr_weather
    events?: ImageSourcePropType;         // ic_dr_event
    yojana?: ImageSourcePropType;         // ic_dr_yojana
    circulars?: ImageSourcePropType;      // ic_dr_circular
    feedback?: ImageSourcePropType;       // ic_dr_feedback
    settings?: ImageSourcePropType;       // ic_setting_menu
    contactDetail?: ImageSourcePropType;  // ic_contact_detail
    login?: ImageSourcePropType;          // ic_menu_new_login
  };
  /** Currently active/selected item id */
  activeItemId?: string;
}

// ─── Menu Data (mirrors drawer_view_guest.xml) ────────────────────────────────
const GROUP_1_IDS = [
  'nav_home_comman',
  'nav_fishingzone_comman',
  'nav_weather_comman',
  'nav_events_comman',
  'nav_yojana_comman',
  'nav_circulars_comman',
  'nav_addcomplain_comman',
];

const GROUP_2_IDS = [
  'nav_settings_comman',
  'nav_contact_detail_comman',
  'nav_login_comman',
];

const ITEM_LABELS: Record<string, string> = {
  nav_home_comman:            'Home',
  nav_fishingzone_comman:     'Fishing Zone',
  nav_weather_comman:         'Weather',
  nav_events_comman:          'Events',
  nav_yojana_comman:          'Yojana',
  nav_circulars_comman:       'Circulars',
  nav_addcomplain_comman:     'Feedback',
  nav_settings_comman:        'Settings',
  nav_contact_detail_comman:  'Contact Details',
  nav_login_comman:           'Login',
};

// ─── DrawerItem ───────────────────────────────────────────────────────────────
interface DrawerItemProps {
  id: string;
  title: string;
  icon?: ImageSourcePropType;
  isActive: boolean;
  onPress: (id: string) => void;
  /** group1 items get white tint; group2 items use default */
  tintWhite?: boolean;
}

const DrawerItem: React.FC<DrawerItemProps> = ({
  id,
  title,
  icon,
  isActive,
  onPress,
  tintWhite = true,
}) => (
  <TouchableOpacity
    style={[styles.menuItem, isActive && styles.menuItemActive]}
    onPress={() => onPress(id)}
    activeOpacity={0.7}
    accessibilityRole="menuitem"
    accessibilityLabel={title}
  >
    <View style={styles.menuIconWrapper}>
      {icon ? (
        <Image
          source={icon}
          style={[styles.menuIcon, tintWhite && styles.menuIconTintWhite]}
          resizeMode="contain"
        />
      ) : (
        <View style={styles.menuIconPlaceholder} />
      )}
    </View>
    <Text style={styles.menuItemText} numberOfLines={1}>
      {title}
    </Text>
  </TouchableOpacity>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const DrawerViewGuest: React.FC<DrawerViewGuestProps> = ({
  onMenuItemPress,
  images = {},
  activeItemId,
}) => {
  const handlePress = (id: string) => {
    onMenuItemPress?.(id);
  };

  const iconMap: Record<string, ImageSourcePropType | undefined> = {
    nav_home_comman:           images.homeMenu,
    nav_fishingzone_comman:    images.fishingZone,
    nav_weather_comman:        images.weather,
    nav_events_comman:         images.events,
    nav_yojana_comman:         images.yojana,
    nav_circulars_comman:      images.circulars,
    nav_addcomplain_comman:    images.feedback,
    nav_settings_comman:       images.settings,
    nav_contact_detail_comman: images.contactDetail,
    nav_login_comman:          images.login,
  };

  return (
    // SafeAreaView handles fitsSystemWindows="true"
    <SafeAreaView style={styles.container}>

      {/* ── Nav Header (nav_header_home.xml) ─────────────────────────────── */}
      <ImageBackground
        source={images.menuHeaderBg}
        style={styles.header}
        resizeMode="cover"
      >
        {/* Overlay so content is readable even without a bg image */}
        <View style={styles.headerOverlay}>
          {/* img_logo — ic_logo_white_background, 100×100dp centered */}
          <Image
            source={images.logo}
            style={styles.logo}
            resizeMode="contain"
          />
          {/* txt_diu_sagar — app_name_title, 35sp, bold, white */}
          <Text style={styles.appName}>Diusagar</Text>
        </View>
      </ImageBackground>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* ── Group 1 (itemIconTint white) ────────────────────────────────── */}
        <View style={styles.group}>
          {GROUP_1_IDS.map((id) => (
            <DrawerItem
              key={id}
              id={id}
              title={ITEM_LABELS[id]}
              icon={iconMap[id]}
              isActive={activeItemId === id}
              onPress={handlePress}
              tintWhite={true}
            />
          ))}
        </View>

        {/* Divider between groups */}
        <View style={styles.divider} />

        {/* ── Group 2 ─────────────────────────────────────────────────────── */}
        <View style={styles.group}>
          {GROUP_2_IDS.map((id) => (
            <DrawerItem
              key={id}
              id={id}
              title={ITEM_LABELS[id]}
              icon={iconMap[id]}
              isActive={activeItemId === id}
              onPress={handlePress}
              tintWhite={true}
            />
          ))}
        </View>
      </ScrollView>

    </SafeAreaView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // NavigationView: background=colorPrimaryDark, layout_gravity="start"
  container: {
    flex: 1,
    backgroundColor: Colors.primaryDark,    // #023672
    width: 280,                             // standard drawer width
  },

  // ── Header (nav_header_home.xml) ─────────────────────────────────────────
  header: {
    width: '100%',
    height: 192,                            // layout_height="192dp"
    backgroundColor: Colors.primaryDark,   // fallback if no bg image
  },
  headerOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',              // gravity="center"
    backgroundColor: 'rgba(2,54,114,0.45)',
  },
  logo: {
    width: 100,                            // layout_width="100dp"
    height: 100,                           // layout_height="100dp"
  },
  appName: {
    color: Colors.white,                   // textColor="@android:color/white"
    fontSize: 35,                          // textSize="35sp"
    fontWeight: 'bold',                    // textStyle="bold"
    marginTop: Spacing.verySmall,
    letterSpacing: 0.5,
  },

  // ── Menu groups ───────────────────────────────────────────────────────────
  scrollView: {
    flex: 1,
  },
  group: {
    paddingVertical: Spacing.verySmall,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.primaryLight,  // subtle separator between groups
    marginHorizontal: Spacing.lg,
    opacity: 0.4,
  },

  // ── DrawerItem ────────────────────────────────────────────────────────────
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,           // 10
    paddingHorizontal: Spacing.lg,         // 16
    minHeight: 48,
    borderRadius: Radius.sm,
    marginHorizontal: Spacing.verySmall,
  },
  menuItemActive: {
    backgroundColor: Colors.primaryLight,  // highlight active item
  },
  menuIconWrapper: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.lg,              // space between icon and text
  },
  menuIcon: {
    width: 24,
    height: 24,
  },
  menuIconTintWhite: {
    // itemIconTint="@android:color/white"
    tintColor: Colors.white,
  },
  menuIconPlaceholder: {
    width: 24,
    height: 24,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primaryLight,
    opacity: 0.3,
  },
  menuItemText: {
    flex: 1,
    color: Colors.white,                   // itemTextColor="@android:color/white"
    fontSize: FontSize.lg,                 // 15
    fontWeight: '500',
  },
});

export default DrawerViewGuest;

// ─── Usage with React Navigation Drawer ──────────────────────────────────────
/*
import { createDrawerNavigator } from '@react-navigation/drawer';
import DrawerViewGuest from './components/DrawerViewGuest';

const Drawer = createDrawerNavigator();

function AppNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <DrawerViewGuest
          activeItemId={props.state.routeNames[props.state.index]}
          onMenuItemPress={(id) => {
            switch (id) {
              case 'nav_home_comman':           props.navigation.navigate('Home'); break;
              case 'nav_fishingzone_comman':    props.navigation.navigate('FishingZone'); break;
              case 'nav_weather_comman':        props.navigation.navigate('Weather'); break;
              case 'nav_events_comman':         props.navigation.navigate('Events'); break;
              case 'nav_yojana_comman':         props.navigation.navigate('Yojana'); break;
              case 'nav_circulars_comman':      props.navigation.navigate('Circulars'); break;
              case 'nav_addcomplain_comman':    props.navigation.navigate('Feedback'); break;
              case 'nav_settings_comman':       props.navigation.navigate('Settings'); break;
              case 'nav_contact_detail_comman': props.navigation.navigate('ContactDetail'); break;
              case 'nav_login_comman':          props.navigation.navigate('Login'); break;
            }
          }}
          images={{
            menuHeaderBg:  require('./assets/mipmap/menu_header_bg.png'),
            logo:          require('./assets/mipmap/ic_logo_white_background.png'),
            homeMenu:      require('./assets/mipmap/home_menu.png'),
            fishingZone:   require('./assets/mipmap/ic_dr_fishingzone.png'),
            weather:       require('./assets/mipmap/ic_dr_weather.png'),
            events:        require('./assets/mipmap/ic_dr_event.png'),
            yojana:        require('./assets/mipmap/ic_dr_yojana.png'),
            circulars:     require('./assets/mipmap/ic_dr_circular.png'),
            feedback:      require('./assets/mipmap/ic_dr_feedback.png'),
            settings:      require('./assets/mipmap/ic_setting_menu.png'),
            contactDetail: require('./assets/mipmap/ic_contact_detail.png'),
            login:         require('./assets/mipmap/ic_menu_new_login.png'),
          }}
        />
      )}
    >
      <Drawer.Screen name="Home" component={HomeScreen} />
    </Drawer.Navigator>
  );
}
*/