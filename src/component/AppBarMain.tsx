import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';

import {SafeAreaView} from 'react-native-safe-area-context';

import {Colors, FontSize, LayoutSize, Spacing} from '../constants/theme';
import {Images} from '../assets/images';

interface Props {
  title: string;
  onHomePress?: () => void;
}

const AppBarMain: React.FC<Props> = ({title, onHomePress}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.toolbar}>
        
        {/* Title */}
        <Text style={styles.title}>
          {title}
        </Text>

        {/* Home Icon */}
        <TouchableOpacity onPress={onHomePress} style={styles.homeButton}>
          <Image
            source={Images.homeMenu}
            style={styles.homeIcon}
          />
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
};

export default AppBarMain;

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: Colors.primary,
  },

  toolbar: {
    height: LayoutSize.toolbarHeight,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
  },

  title: {
    color: Colors.white,
    fontSize: FontSize.big,
    textAlign: 'center',
    fontWeight: 'bold',
  },

  homeButton: {
    position: 'absolute',
    right: Spacing.md,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },

  homeIcon: {
    width: 26,
    height: 26,
    resizeMode: 'contain',
  },
});