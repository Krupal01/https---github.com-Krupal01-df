import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Animated,
  useWindowDimensions,
  ImageSourcePropType,
} from 'react-native';
import { Colors, FontSize, Spacing, LayoutSize } from '../constants/theme'; // adjust path

// ─── Types ────────────────────────────────────────────────────────────────────
export interface MenuItem {
  id: string;
  image: ImageSourcePropType;
  title: string; // used for toolbar title on navigate
}

interface MenuScreenProps {
  /** 6 menu image items matching prepareItem() order */
  menuItems: MenuItem[];
  /** Background image (@mipmap/menu_header_bg) */
  headerBgImage?: ImageSourcePropType;
  /** Logo image (@mipmap/ic_logo_white_background) */
  logoImage?: ImageSourcePropType;
  /** Alert text from API (null = hide alert bar) */
  alertText?: string | null;
  /** Called when alert bar is pressed */
  onAlertPress?: () => void;
  /** Called when a menu grid item is pressed */
  onMenuPress?: (id: string, title: string) => void;
}

// ─── AlertBar (layout_alert.xml) ─────────────────────────────────────────────
interface AlertBarProps {
  text: string;
  onPress: () => void;
  blinkAnim: Animated.Value;
}

const AlertBar: React.FC<AlertBarProps> = ({ text, onPress, blinkAnim }) => (
  <Animated.View style={[styles.alertContainer, { opacity: blinkAnim }]}>
    <TouchableOpacity
      style={styles.alertInner}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.alertIcon}>⚠️</Text>
      <Text style={styles.alertText} numberOfLines={1}>
        {text}
      </Text>
    </TouchableOpacity>
  </Animated.View>
);

// ─── GridItem ─────────────────────────────────────────────────────────────────
interface GridItemProps {
  item: MenuItem;
  itemWidth: number;
  onPress: (id: string, title: string) => void;
}

const GridItem: React.FC<GridItemProps> = ({ item, itemWidth, onPress }) => (
  <TouchableOpacity
    style={[styles.gridItem, { width: itemWidth, height: itemWidth * 0.62 }]}
    onPress={() => onPress(item.id, item.title)}
    activeOpacity={0.85}
  >
    <Image source={item.image} style={styles.gridImage} resizeMode="stretch" />
  </TouchableOpacity>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────
const MenuScreen: React.FC<MenuScreenProps> = ({
  menuItems,
  headerBgImage,
  logoImage,
  alertText,
  onAlertPress,
  onMenuPress,
}) => {
  const { width } = useWindowDimensions();

  // Blinking animation — matches R.anim.blinking_animation
  const blinkAnim = useRef(new Animated.Value(1)).current;
  React.useEffect(() => {
    const blink = Animated.loop(
      Animated.sequence([
        Animated.timing(blinkAnim, {
          toValue: 0.2,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(blinkAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    );
    blink.start();
    return () => blink.stop();
  }, [blinkAnim]);

  // 2-column grid — matches GridLayoutManager(context, 2)
  const GAP = 2;
  const itemWidth = (width - GAP) / 2;

  const handleMenuPress = (id: string, title: string) => {
    onMenuPress?.(id, title);
  };

  return (
    <View style={styles.container}>

      {/* ── Header (FrameLayout, weight=0.3) ──────────────────────────────── */}
      <View style={styles.headerFrame}>
        {/* Background image — @mipmap/menu_header_bg */}
        <ImageBackground
          source={headerBgImage}
          style={StyleSheet.absoluteFillObject}
          resizeMode="cover"
        />

        {/* Center content: logo + titles */}
        <View style={styles.headerContent}>
          {/* ic_logo_white_background, height=80dp */}
          <Image
            source={logoImage}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* txt_diu_sagar — app_name_title, titleOne size, bold */}
          <Text style={styles.titleOne}>Diusagar</Text>

          {/* txt_diu_sagar_sub — txtFisheries, titleTwo, bold, allCaps */}
          <Text style={styles.titleTwo}>FISHERIES DEPARTMENT, DIU</Text>

          {/* txtadministration — titleThree, bold */}
          <Text style={styles.titleThree}>
            U.T. Administration of Daman &amp; Diu
          </Text>
        </View>

        {/* Alert bar — layout_alert, gravity=bottom, visible only when alertText set */}
        {alertText ? (
          <View style={styles.alertWrapper}>
            <AlertBar
              text={alertText}
              onPress={onAlertPress ?? (() => {})}
              blinkAnim={blinkAnim}
            />
          </View>
        ) : null}
      </View>

      {/* ── RecyclerView → FlatList (weight=0.7) ──────────────────────────── */}
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        numColumns={2}                          // GridLayoutManager(context, 2)
        style={styles.list}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={{ gap: GAP }}
        ItemSeparatorComponent={() => <View style={{ height: GAP }} />}
        renderItem={({ item }) => (
          <GridItem
            item={item}
            itemWidth={itemWidth}
            onPress={handleMenuPress}
          />
        )}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  // ── Header ────────────────────────────────────────────────────────────────
  headerFrame: {
    flex: 0.35,                               // layout_weight="0.3" approx
    minHeight: LayoutSize.homeBgHeight,       // 210
    backgroundColor: Colors.primaryDark,     // fallback
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: Spacing.xl,
  },
  logo: {
    width: 100,
    height: 80,                              // layout_height="80dp"
    marginBottom: Spacing.verySmall,
  },
  titleOne: {
    color: Colors.white,
    fontSize: FontSize.titleOne,             // 30
    fontWeight: 'bold',
  },
  titleTwo: {
    color: Colors.white,
    fontSize: FontSize.titleTwo,             // 18
    fontWeight: 'bold',
    textTransform: 'uppercase',             // textAllCaps="true"
    marginTop: Spacing.verySmall,
  },
  titleThree: {
    color: Colors.white,
    fontSize: FontSize.titleThree,           // 15
    fontWeight: 'bold',
    marginTop: Spacing.verySmall,
  },

  // ── Alert Bar (layout_alert) ───────────────────────────────────────────────
  alertWrapper: {
    position: 'absolute',
    bottom: Spacing.md,
    left: Spacing.lg,
    right: Spacing.lg,
  },
  alertContainer: {
    backgroundColor: Colors.orange,
    borderRadius: 6,
    overflow: 'hidden',
  },
  alertInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.small,
  },
  alertIcon: {
    fontSize: 14,
    marginRight: Spacing.small,
  },
  alertText: {
    flex: 1,
    color: Colors.white,
    fontSize: FontSize.sm,
    fontWeight: '600',
  },

  // ── Grid (RecyclerView → FlatList) ────────────────────────────────────────
  list: {
    flex: 0.65,
  },
  listContent: {
    // matches android:layout_margin="@dimen/activity_vertical_margin" = 16dp
    // but original uses 2dp item decoration only — keep flush like original
  },
  gridItem: {
    overflow: 'hidden',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
});

export default MenuScreen;