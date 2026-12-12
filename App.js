import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  ScrollView, 
  StatusBar 
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      {/* Step 7: SafeAreaView */}
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#333" />

        {/* Step 5: Flexbox Header */}
        <View style={styles.header}>
          {/* Step 2: Local Image */}
          <Image 
            source={require('./assets/profile.png')} 
            style={styles.profileImage} 
          />
          {/* Step 1: Basic Text */}
          <Text style={styles.name}>Maria Santos</Text>
          <Text style={styles.course}>BS Information Technology</Text>
        </View>

        {/* Step 6: ScrollView for Body */}
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.text}>
            Hi! I am a second-year IT student who loves building mobile apps and learning new tools.
          </Text>

          <Text style={styles.sectionTitle}>Hobbies</Text>
          <Text style={styles.text}>• Reading</Text>
          <Text style={styles.text}>• Gaming</Text>
          <Text style={styles.text}>• Basketball</Text>
          <Text style={styles.text}>• Cooking</Text>

          <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
          {/* Step 3: Online Image */}
          <Image 
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} 
            style={styles.onlineImage} 
          />
        </ScrollView>

        {/* Step 5: Flexbox Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Maria Santos</Text>
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// Step 4: StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#333',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#555',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#fff',
    marginBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  course: {
    fontSize: 14,
    color: '#ccc',
  },
  body: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  bodyContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
    color: '#333',
  },
  text: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  onlineImage: {
    width: 100,
    height: 100,
    marginTop: 10,
    marginBottom: 30,
    borderRadius: 10,
  },
  footer: {
    backgroundColor: '#333',
    padding: 15,
    alignItems: 'center',
  },
  footerText: {
    color: '#ccc',
    fontSize: 12,
  },
});