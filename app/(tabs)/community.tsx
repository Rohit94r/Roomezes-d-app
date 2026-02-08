import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { router } from 'expo-router';

export default function Community() {
  const { user } = useAuth();
  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkVerification();
  }, []);

  const checkVerification = async () => {
    try {
      const { data } = await supabase
        .from('users')
        .select('verified')
        .eq('id', user?.id)
        .single();

      setVerified(data?.verified || false);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#EF4444" />
      </View>
    );
  }

  if (!verified) {
    return (
      <View style={styles.container}>
        <View style={styles.notVerified}>
          <Text style={styles.lockIcon}>🔒</Text>
          <Text style={styles.notVerifiedTitle}>Verification Required</Text>
          <Text style={styles.notVerifiedText}>
            Complete your student verification to access community features
          </Text>
          <TouchableOpacity style={styles.verifyButton}>
            <Text style={styles.verifyButtonText}>Get Verified</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const sections = [
    { id: 'lost', name: 'Lost & Found', icon: '🔍', desc: 'Report lost items' },
    { id: 'buy', name: 'Buy & Sell', icon: '🛒', desc: 'Marketplace' },
    { id: 'discuss', name: 'Discussions', icon: '💬', desc: 'College topics' },
    { id: 'skills', name: 'Skill Showcase', icon: '🎯', desc: 'Share your skills' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Community</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>✓ Verified</Text>
        </View>
      </View>

      {sections.map((section) => (
        <TouchableOpacity
          key={section.id}
          style={styles.sectionCard}
          onPress={() => router.push(`/community/${section.id}`)}
        >
          <Text style={styles.sectionIcon}>{section.icon}</Text>
          <View style={styles.sectionInfo}>
            <Text style={styles.sectionName}>{section.name}</Text>
            <Text style={styles.sectionDesc}>{section.desc}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  badge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  notVerified: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  lockIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  notVerifiedTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  notVerifiedText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  verifyButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  sectionInfo: {
    flex: 1,
  },
  sectionName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  sectionDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  arrow: {
    fontSize: 30,
    color: '#ccc',
  },
});
