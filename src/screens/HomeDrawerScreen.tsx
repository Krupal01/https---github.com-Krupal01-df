import AppBarHome from '../component/AppBarHome';
import { View, StyleSheet } from 'react-native';
import { GuestDrawerParamList } from '../navigation/GuestDrawerNavigator';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import MenuScreen from './GuestMenuScreen';
import { Images } from '../assets/images';

type HomeNavProp = DrawerNavigationProp<GuestDrawerParamList, 'Home'>;

const HomeDrawerScreen = ({ navigation }: { navigation: HomeNavProp }) => {
  // Menu items — en language images (matches prepareItem() "en" branch)
  const menuItems = [
    { id: '0', title: 'Fishing Zone', image: Images.fishingZoneMenu },
    { id: '1', title: 'Weather',      image: Images.weatherMenu },
    { id: '2', title: 'Events',       image: Images.eventsMenu },
    { id: '3', title: 'Yojana',       image: Images.yojanaMenu },
    { id: '4', title: 'Circulars',    image: Images.circularsMenu },
    { id: '5', title: 'Feedback',     image: Images.feedbackMenu },
  ];

  const handleMenuPress = (id: string, title: string) => {
    // Mirrors moveToScreen() switch case
    switch (id) {
      case '0': navigation.navigate('FishingZone'); break;
      case '1': navigation.navigate('Weather');     break;
      case '2': navigation.navigate('Events');      break;
      case '3': navigation.navigate('Yojana');      break;
      case '4': navigation.navigate('Circulars');   break;
      case '5': navigation.navigate('Feedback');    break;
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* AppBarHome — showHomeIcon=true, showLoginBtn=false (GuestUserActivity default) */}
      <AppBarHome
        title="DASHBOARD"
        showHomeIcon={true}
        showLoginBtn={false}
        homeMenuImage={Images.homeMenu}
        onMenuPress={() => navigation.openDrawer()}
        onHomePress={() => navigation.navigate('Home')}
      />
      <MenuScreen
        menuItems={menuItems}
        headerBgImage={Images.menuHeaderBg}
        logoImage={Images.icLogoWhiteBackground}
        alertText={null}       // replace with API response
        onAlertPress={() => {/* show heavy rain alert dialog */}}
        onMenuPress={handleMenuPress}
      />
    </View>
  );
};

export default HomeDrawerScreen;