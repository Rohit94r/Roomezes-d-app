import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function Canteen() {
  const [canteens, setCanteens] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCanteens();
  }, []);

  const fetchCanteens = async () => {
    try {
      const { data, error } = await supabase
        .from('canteens')
        .select('*')
        .eq('active', true);

      if (error) throw error;
      setCanteens(data || []);
    } catch (error) {
      console.error('Error fetching canteens:', error);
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

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Choose Canteen</Text>
      </View>

      {canteens.map((canteen) => (
        <TouchableOpacity
          key={canteen.id}
          style={styles.canteenCard}
          onPress={() => router.push(`/canteen/${canteen.id}`)}
        >
          <View style={styles.canteenInfo}>
            <Text style={styles.canteenName}>{canteen.name}</Text>
            <Text style={styles.canteenDesc}>{canteen.description}</Text>
            <Text style={styles.canteenTiming}>⏰ {canteen.timing}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

      {canteens.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No canteens available</Text>
        </View>
      )}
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
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  canteenCard: {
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
  canteenInfo: {
    flex: 1,
  },
  canteenName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  canteenDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  canteenTiming: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 8,
  },
  arrow: {
    fontSize: 30,
    color: '#ccc',
  },
  empty: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});
