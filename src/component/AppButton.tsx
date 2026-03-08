import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Image,
  ViewStyle,
} from 'react-native';

import {Colors, FontSize, LayoutSize} from '../constants/theme';
import {Images} from '../assets/images';

interface Props {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
}

const AppButton: React.FC<Props> = ({title, onPress, style}) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Image
        source={Images.loginBtnImg}
        style={styles.bg}
        resizeMode="stretch"
      />

      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: LayoutSize.buttonHeight + 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  text: {
    color: Colors.white,
    fontSize: FontSize.big,
  },
});

{/* 
<AppButton
  title={t('nav_login_comman')}
  onPress={() => console.log('login')}
/> 
*/}