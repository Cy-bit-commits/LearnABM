import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProp, RouteProp } from '@react-navigation/native';
import { LEARNING_TOPICS } from '../data/LearningContent';
import { RootStackParamList } from '../Types';
import { COLORS } from '../constants/Theme';

type Props = { navigation: NavigationProp<RootStackParamList>; route: RouteProp<RootStackParamList, 'LearningDetail'>; };

const { width } = Dimensions.get('window');

// Smart Component to render our "Markdown-lite" with modern styling
const FormattedContent = ({ content }: { content: string }) => {
  if (!content) return null;
  const lines = content.split('\n');
  
  return (
    <View>
      {lines.map((line, index) => {
        const trimmed = line.trim();
        
        // Skip empty lines
        if (!trimmed) return <View key={index} style={{height: 12}} />;

        // Header 1 (# Title)
        if (line.startsWith('# ')) {
          return <Text key={index} style={styles.mdHeader1} selectable>{line.replace('# ', '')}</Text>;
        }
        
        // Bold Lines (** Text **)
        if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
           return <Text key={index} style={styles.mdBold} selectable>{trimmed.replace(/\*\*/g, '')}</Text>;
        }

        // Bullet Points (- Item)
        if (trimmed.startsWith('- ')) {
          return (
            <View key={index} style={styles.mdBulletItem}>
              <View style={styles.mdBulletContainer}>
                <View style={styles.mdBulletDot} />
              </View>
              <Text style={styles.mdText} selectable>{trimmed.replace('- ', '')}</Text>
            </View>
          );
        }

        // Standard Paragraph
        return <Text key={index} style={styles.mdText} selectable>{line}</Text>;
      })}
    </View>
  );
};

export const LearningDetailScreen = ({ navigation, route }: Props) => {
  const { topicId } = route.params;
  const topic = LEARNING_TOPICS[topicId];

  if (!topic) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
           <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.backText}>← Back</Text></TouchableOpacity>
        </View>
        <Text style={{ padding: 20 }}>Topic not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        
        {/* Modern Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Learning Material</Text>
          <View style={{ width: 60 }} /> 
        </View>

        {/* Content Area */}
        <View style={styles.contentBackground}>
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            
            {/* Unique Folder Tab Design */}
            <View style={styles.folderTabContainer}>
              <View style={styles.folderTab}>
                <Text style={styles.tabText}>{topicId.toUpperCase()}</Text>
              </View>
            </View>

            {/* Main Card / Paper */}
            <View style={styles.paperSheet}>
              {/* Decorative Accent Strip */}
              <View style={styles.paperHeaderStrip} />
              
              <View style={styles.paperContent}>
                {/* Title Section */}
                <View style={styles.titleContainer}>
                  <Text style={styles.docTitle} selectable>{topic.title}</Text>
                  <View style={styles.titleUnderline} />
                </View>
                
                {/* Dynamic Content */}
                <FormattedContent content={topic.content} />
                
                <View style={styles.docFooter}>
                  <Text style={styles.pageNumber}>Learn ABM • Digital Module</Text>
                </View>
              </View>
            </View>

          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.primary 
  },
  safeArea: {
    flex: 1,
  },
  
  // Header
  header: { 
    height: 56, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20,
    backgroundColor: COLORS.primary,
  },
  backBtn: { 
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
  },
  backText: { 
    color: 'white', 
    fontWeight: '600', 
    fontSize: 14 
  },
  headerTitle: { 
    color: 'white', 
    fontSize: 18, 
    fontWeight: 'bold', 
    letterSpacing: 0.5 
  },

  // Background
  contentBackground: { 
    flex: 1, 
    backgroundColor: '#F3F4F6', // Modern light gray
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  scrollContent: { 
    padding: 20, 
    paddingTop: 30, 
    paddingBottom: 60 
  },

  // Folder Tab
  folderTabContainer: {
    alignItems: 'flex-start',
    marginLeft: 10,
    marginBottom: -15, // Overlap effect
    zIndex: 1,
  },
  folderTab: { 
    backgroundColor: COLORS.accent, // Use accent color for pop
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    shadowColor: '#000', 
    shadowOpacity: 0.15, 
    shadowRadius: 4,
    shadowOffset: { width: 2, height: -2 },
    elevation: 4 
  },
  tabText: { 
    color: 'white', 
    fontSize: 12, 
    fontWeight: '800', 
    letterSpacing: 1,
    textTransform: 'uppercase'
  },

  // Paper Sheet
  paperSheet: { 
    backgroundColor: 'white', 
    borderRadius: 20, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 10 }, 
    shadowOpacity: 0.08, 
    shadowRadius: 20, 
    elevation: 6, 
    overflow: 'hidden',
    minHeight: 500,
  },
  paperHeaderStrip: { 
    height: 8, 
    backgroundColor: COLORS.primary, 
    width: '100%',
    opacity: 0.8
  },
  paperContent: { 
    padding: 24,
    paddingTop: 30,
  },

  // Typography & Content
  titleContainer: {
    marginBottom: 30,
    alignItems: 'center',
  },
  docTitle: { 
    fontSize: 26, 
    fontWeight: '800', 
    color: COLORS.black, 
    textAlign: 'center', 
    marginBottom: 12, 
    letterSpacing: -0.5,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium' 
  },
  titleUnderline: {
    height: 4,
    width: 60,
    backgroundColor: COLORS.accent,
    borderRadius: 2,
  },
  
  // Markdown Styles
  mdHeader1: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 24,
    marginBottom: 12,
    letterSpacing: 0.2,
  },
  mdBold: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: '#1F2937', // Darker gray
    marginBottom: 8,
    marginTop: 8,
  },
  mdText: {
    fontSize: 16,
    lineHeight: 28,
    color: '#4B5563', // Soft gray for reading
    textAlign: 'left',
    marginBottom: 8,
  },
  mdBulletItem: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingLeft: 4,
  },
  mdBulletContainer: {
    width: 24,
    justifyContent: 'flex-start',
    paddingTop: 10,
  },
  mdBulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.accent,
  },

  // Footer
  docFooter: { 
    marginTop: 50, 
    borderTopWidth: 1, 
    borderColor: '#F3F4F6', 
    paddingTop: 20, 
    alignItems: 'center' 
  },
  pageNumber: { 
    color: '#9CA3AF', 
    fontSize: 12, 
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase'
  },
});