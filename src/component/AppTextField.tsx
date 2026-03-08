import React from 'react';
import {
  TextInput,
  StyleSheet,
  TextInputProps,
  View,
} from 'react-native';

import {Colors, FontSize, Radius, Spacing} from '../constants/theme';

interface Props extends TextInputProps {}

const AppTextField: React.FC<Props> = ({style, ...props}) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={Colors.black}
        {...props}
      />
    </View>
  );
};

export default AppTextField;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: Spacing.lg,
  },

  input: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: Spacing.inner,
    fontSize: FontSize.lg,
    color: Colors.black,
  },
});


{/* 
<AppTextField
  placeholder={t('hint_user_name')}
  value={username}
  maxLength={12}
  onChangeText={setUsername}
/>

<AppTextField
  placeholder={t('login_password')}
  secureTextEntry
  value={password}
  onChangeText={setPassword}
/> 

*/}