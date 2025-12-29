import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { NavigationContainer, NavigationProp } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WorksheetProvider, useWorksheet } from './src/Store';
import { COLORS } from './src/constants/Theme';
import { DrawerProvider, BurgerIcon } from './src/components/CustomDrawer';

import { JournalScreenFixed } from './src/screens/JournalScreen'; 
import { LedgerScreen } from './src/screens/LedgerScreen';
import { PreviousWorksScreen } from './src/screens/PreviousWorksScreen';
import { LearningDetailScreen } from './src/screens/LearningDetailScreen';
import { LearningMaterialsScreen } from './src/screens/LearningMaterialsScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Menu: undefined;
  Journal: undefined;
  Ledger: undefined;
  PreviousWorks: undefined;
  LearningDetail: { topicId: string };
  LearningMaterials: undefined;
};

type StackNavigation = NavigationProp<RootStackParamList>;

const WelcomeScreen = ({ navigation }: { navigation: StackNavigation }) => (
  <SafeAreaView style={styles.container}>
    <View style={styles.centeredContent}>
      <Text style={styles.title}>WELCOME!</Text>
      <Text style={styles.subtitle}>Learn ABM: Journal & Ledger</Text>
      <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('Menu')}>
        <Text style={styles.buttonText}>Start Learning</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
);

const MenuScreen = ({ navigation }: { navigation: StackNavigation }) => {
  const { resetWorksheet } = useWorksheet();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.menuHeader}>
        <BurgerIcon />
        <Text style={styles.menuHeaderTitle}>Dashboard</Text>
        <View style={{ width: 44 }} />
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.spacer} />
        <TouchableOpacity style={styles.actionButton} onPress={() => { resetWorksheet(); navigation.navigate('Journal'); }}>
          <Text style={styles.actionButtonText}>Create New Journal</Text>
          <Text style={styles.actionButtonSubtext}>Start a new worksheet</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.outlineButton]} onPress={() => navigation.navigate('PreviousWorks')}>
          <Text style={[styles.actionButtonText, { color: COLORS.primary }]}>Previous Works</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <WorksheetProvider>
        <NavigationContainer>
          <DrawerProvider>
            <StatusBar barStyle="dark-content" />
            <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.white } }}>
              <Stack.Screen name="Welcome" component={WelcomeScreen} />
              <Stack.Screen name="Menu" component={MenuScreen} />
              <Stack.Screen name="Journal" component={JournalScreenFixed} />
              <Stack.Screen name="Ledger" component={LedgerScreen} />
              <Stack.Screen name="PreviousWorks" component={PreviousWorksScreen} />
              <Stack.Screen name="LearningDetail" component={LearningDetailScreen} />
              <Stack.Screen name="LearningMaterials" component={LearningMaterialsScreen} />
            </Stack.Navigator>
          </DrawerProvider>
        </NavigationContainer>
      </WorksheetProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  menuHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 10, backgroundColor: COLORS.primary },
  menuHeaderTitle: { fontSize: 20, fontWeight: 'bold', color: 'white' },
  centeredContent: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  scrollContent: { padding: 20, flexGrow: 1, justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: COLORS.primary, marginBottom: 10 },
  subtitle: { fontSize: 18, color: COLORS.text, marginBottom: 40 },
  primaryButton: { backgroundColor: COLORS.primary, paddingVertical: 15, paddingHorizontal: 40, borderRadius: 8, width: '100%', alignItems: 'center' },
  buttonText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
  actionButton: { backgroundColor: COLORS.primary, padding: 20, borderRadius: 10, marginBottom: 15, alignItems: 'center' },
  actionButtonText: { color: COLORS.white, fontSize: 18, fontWeight: 'bold' },
  actionButtonSubtext: { color: '#E0E0E0', fontSize: 14 },
  outlineButton: { backgroundColor: COLORS.white, borderColor: COLORS.primary, borderWidth: 1, marginTop: 10 },
  spacer: { height: 20 },
});