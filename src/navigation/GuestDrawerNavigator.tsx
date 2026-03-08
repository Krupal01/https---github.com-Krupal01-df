import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

import { RootStackParamList } from './RootNavigator';
import DrawerViewGuest from '../component/drawer/DrawerViewGuest';
import HomeDrawerScreen from '../screens/HomeDrawerScreen';
import { Images } from '../assets/images';
import FishingZoneScreen from '../screens/FishingZoneScreen';
import WeatherScreen from '../screens/WeatherScreen';
import EventsScreen from '../screens/EventsScreen';
import YojanaScreen from '../screens/YojanaScreen';
import CircularsScreen from '../screens/CircularsScreen';
import FeedbackScreen from '../screens/FeedbackScreen';

export type GuestDrawerParamList = {
  Home: undefined;
  FishingZone: undefined;
  Weather: undefined;
  Events: undefined;
  Yojana: undefined;
  Circulars: undefined;
  Feedback: undefined;
};

// ─── Navigators ───────────────────────────────────────────────────────────────
const Stack = createNativeStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator<GuestDrawerParamList>();

// ─── Drawer title map (mirrors GuestUserActivity.mTitle.setText) ──────────────
const SCREEN_TITLES: Record<keyof GuestDrawerParamList, string> = {
  Home:        'DASHBOARD',
  FishingZone: 'Fishing Zone',
  Weather:     'Weather',
  Events:      'Events',
  Yojana:      'Yojana',
  Circulars:   'Circulars',
  Feedback:    'Feedback',
};

// ─── GuestDrawerNavigator ─────────────────────────────────────────────────────
const GuestDrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,   // we render AppBarHome ourselves inside each screen
        drawerStyle: {
          width: 280,
          backgroundColor: 'transparent', // DrawerViewGuest handles its own bg
        },
      }}
      drawerContent={(props) => {
        const currentRoute = props.state.routeNames[props.state.index] as keyof GuestDrawerParamList;
        return (
          <DrawerViewGuest
            activeItemId={currentRoute}
            onMenuItemPress={(id) => {
              // Mirror Android drawer item click → replace fragment
              switch (id) {
                case 'nav_home_comman':
                  props.navigation.navigate('Home'); break;
                case 'nav_fishingzone_comman':
                  props.navigation.navigate('FishingZone'); break;
                case 'nav_weather_comman':
                  props.navigation.navigate('Weather'); break;
                case 'nav_events_comman':
                  props.navigation.navigate('Events'); break;
                case 'nav_yojana_comman':
                  props.navigation.navigate('Yojana'); break;
                case 'nav_circulars_comman':
                  props.navigation.navigate('Circulars'); break;
                case 'nav_addcomplain_comman':
                  props.navigation.navigate('Feedback'); break;
                case 'nav_login_comman':
                  // Log out → go back to Login, clear drawer stack
                  props.navigation.getParent()?.reset({
                    index: 0,
                    routes: [{ name: 'Login' }],
                  });
                  break;
                default:
                  props.navigation.closeDrawer();
              }
              props.navigation.closeDrawer();
            }}
            images={{
              menuHeaderBg:  Images.menuHeaderBg,
              logo:          Images.icLogoWhiteBackground,
              homeMenu:      Images.homeMenu,
              fishingZone:   Images.icDrFishingzone,
              weather:       Images.icDrWeather,
              events:        Images.icDrEvent,
              yojana:        Images.icDrYojana,
              circulars:     Images.icDrCircular,
              feedback:      Images.icDrFeedback,
              settings:      Images.icSettingMenu,
              contactDetail: Images.icContactDetail,
              login:         Images.icMenuNewLogin,
            }}
          />
        );
      }}
    >
      <Drawer.Screen name="Home"        component={HomeDrawerScreen} />
      <Drawer.Screen name="FishingZone" component={FishingZoneScreen} />
      <Drawer.Screen name="Weather"     component={WeatherScreen} />
      <Drawer.Screen name="Events"      component={EventsScreen} />
      <Drawer.Screen name="Yojana"      component={YojanaScreen} />
      <Drawer.Screen name="Circulars"   component={CircularsScreen} />
      <Drawer.Screen name="Feedback"    component={FeedbackScreen} />
    </Drawer.Navigator>
  );
};

export default GuestDrawerNavigator;