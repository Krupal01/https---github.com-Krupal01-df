import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';

import {Colors, FontSize, Spacing, LayoutSize} from '../constants/theme';
import {Images} from '../assets/images';

interface Props {
  title: string;

  showBack?: boolean;
  showHome?: boolean;
  showNext?: boolean;
  showDownload?: boolean;
  showMore?: boolean;

  onBackPress?: () => void;
  onHomePress?: () => void;
  onNextPress?: () => void;
  onDownloadPress?: () => void;
  onMorePress?: () => void;
}

const MainToolbarNew: React.FC<Props> = ({
  title,
  showBack = false,
  showHome = false,
  showNext = false,
  showDownload = false,
  showMore = false,
  onBackPress,
  onHomePress,
  onNextPress,
  onDownloadPress,
  onMorePress,
}) => {
  return (
    <View style={styles.toolbar}>
      
      {/* Left Section */}
      <View style={styles.leftSection}>
        {showBack && (
          <TouchableOpacity onPress={onBackPress} style={styles.iconBtn}>
            <Image source={Images.ic_back} style={styles.icon} />
          </TouchableOpacity>
        )}

        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Right Section */}
      <View style={styles.rightSection}>

        {showDownload && (
          <TouchableOpacity onPress={onDownloadPress} style={styles.iconBtn}>
            <Image source={Images.pdfDownNew} style={styles.icon} />
          </TouchableOpacity>
        )}

        {showMore && (
          <TouchableOpacity onPress={onMorePress} style={styles.iconBtn}>
            <Image source={Images.icPdfMoreOp} style={styles.icon} />
          </TouchableOpacity>
        )}

        {showNext && (
          <TouchableOpacity onPress={onNextPress} style={styles.iconBtn}>
            <Image source={Images.icPrintWhite} style={styles.icon} />
          </TouchableOpacity>
        )}

        {showHome && (
          <TouchableOpacity onPress={onHomePress} style={styles.iconBtn}>
            <Image source={Images.homeMenu} style={styles.icon} />
          </TouchableOpacity>
        )}

      </View>

    </View>
  );
};

export default MainToolbarNew;

const styles = StyleSheet.create({
  toolbar: {
    height: LayoutSize.toolbarHeight || 56,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    color: Colors.white,
    fontSize: FontSize.xl,
    fontWeight: 'bold',
    marginLeft: Spacing.md,
  },

  iconBtn: {
    padding: 6,
  },

  icon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
});