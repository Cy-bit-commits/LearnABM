import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions, Pressable } from 'react-native';
import { COLORS } from '../constants/Theme';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Polyline } from 'react-native-svg';

const { width } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.75;

// --- ICONS (SVG) ---
const DashboardIcon = ({ color = "white", size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <Polyline points="9 22 9 12 15 12 15 22" />
  </Svg>
);
const BookIcon = ({ color = "white", size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <Path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </Svg>
);
const JournalIcon = ({ color = "white", size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </Svg>
);
const FolderIcon = ({ color = "white", size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </Svg>
);

interface DrawerContextType {
  isOpen: boolean; toggleDrawer: () => void; closeDrawer: () => void;
}
const DrawerContext = createContext<DrawerContextType | undefined>(undefined);

export const useDrawer = () => {
  const context = useContext(DrawerContext);
  if (!context) throw new Error('useDrawer must be used within a DrawerProvider');
  return context;
};

export const BurgerIcon = () => {
  const { toggleDrawer } = useDrawer();
  return (
    <TouchableOpacity onPress={toggleDrawer} style={styles.burgerContainer} activeOpacity={0.7}>
      <View style={styles.burgerLine} />
      <View style={styles.burgerLine} />
      <View style={styles.burgerLine} />
    </TouchableOpacity>
  );
};

export const DrawerProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current; 
  const fadeAnim = useRef(new Animated.Value(0)).current; 
  const navigation = useNavigation<any>();

  const toggleDrawer = () => setIsOpen(!isOpen);
  const closeDrawer = () => setIsOpen(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, { toValue: isOpen ? 0 : -DRAWER_WIDTH, duration: 300, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: isOpen ? 1 : 0, duration: 300, useNativeDriver: true }),
    ]).start();
  }, [isOpen]);

  const handleNavigation = (screen: string, params?: any) => {
    closeDrawer();
    setTimeout(() => { navigation.navigate(screen, params); }, 150);
  };

  return (
    <DrawerContext.Provider value={{ isOpen, toggleDrawer, closeDrawer }}>
      <View style={{ flex: 1, zIndex: 1 }}>{children}</View>
      <Animated.View style={[styles.backdropContainer, { opacity: fadeAnim }, { zIndex: isOpen ? 999 : -1 }]} pointerEvents={isOpen ? 'auto' : 'none'}>
        <Pressable style={styles.backdropPressable} onPress={closeDrawer} />
      </Animated.View>
      <Animated.View style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}>
        <SafeAreaView style={styles.drawerSafeArea} edges={['top', 'bottom']}>
          <View style={styles.drawerContent}>
            <View style={styles.drawerHeader}>
              <Text style={styles.drawerTitle}>Learn ABM</Text>
              <TouchableOpacity onPress={closeDrawer} style={styles.closeBtnContainer} hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.menuItems}>
              <DrawerItem label="Dashboard" icon={<DashboardIcon />} onPress={() => handleNavigation('Menu')} />
              <DrawerItem label="Learning Materials" icon={<BookIcon />} onPress={() => handleNavigation('LearningMaterials')} />
              <View style={styles.divider} />
              <DrawerItem label="Journal Practice" icon={<JournalIcon />} onPress={() => handleNavigation('Journal')} />
              <DrawerItem label="Previous Works" icon={<FolderIcon />} onPress={() => handleNavigation('PreviousWorks')} />
            </View>
            <Text style={styles.versionText}>v2.0.0 Business Mode</Text>
          </View>
        </SafeAreaView>
      </Animated.View>
    </DrawerContext.Provider>
  );
};

const DrawerItem = ({ label, icon, onPress }: { label: string, icon?: React.ReactNode, onPress: () => void }) => (
  <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.iconContainer}>{icon}</View>
    <Text style={styles.itemText}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  burgerContainer: { padding: 8, justifyContent: 'center', alignItems: 'center', width: 44, height: 44, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.2)' },
  burgerLine: { width: 22, height: 2.5, backgroundColor: 'white', marginVertical: 2.5, borderRadius: 2 },
  backdropContainer: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  backdropPressable: { flex: 1, width: '100%', height: '100%' },
  drawer: { position: 'absolute', top: 0, bottom: 0, left: 0, width: DRAWER_WIDTH, backgroundColor: COLORS.primary, zIndex: 1000, shadowColor: "#000", shadowOffset: { width: 5, height: 0 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 10 },
  drawerSafeArea: { flex: 1 },
  drawerContent: { flex: 1, paddingHorizontal: 20, paddingVertical: 10 },
  drawerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.2)', paddingBottom: 15 },
  drawerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  closeBtnContainer: { padding: 5, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 20, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  closeBtn: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  menuItems: { flex: 1 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  iconContainer: { width: 30, alignItems: 'center', marginRight: 10 },
  itemText: { color: 'white', fontSize: 15, fontWeight: '500' },
  divider: { height: 30 },
  versionText: { color: 'rgba(255,255,255,0.3)', textAlign: 'center', fontSize: 12, marginBottom: 10 },
});