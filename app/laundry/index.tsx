import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function Laundry() {
  const status = 'Ready for Pickup'; // Washing, Drying, Ready for Pickup, Delivered
  const history = [
    { id: 1, date: '06 Feb', items: 12, status: 'Delivered', cost: '₹180' },
    { id: 2, date: '02 Feb', items: 8, status: 'Delivered', cost: '₹120' },
  ];

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'Washing': return '#3B82F6';
      case 'Ready for Pickup': return '#10B981';
      default: return '#6B7280';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>Current Status</Text>
        <Text style={[styles.statusValue, { color: getStatusColor(status) }]}>{status}</Text>
        <Text style={styles.statusDesc}>Order #LND-2026-003</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '100%', backgroundColor: getStatusColor(status) }]} />
        </View>
      </View>

      <View style={styles.actionGrid}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>🧺</Text>
          <Text style={styles.actionText}>Schedule Pickup</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>💰</Text>
          <Text style={styles.actionText}>Rate List</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Orders</Text>
        {history.map((item) => (
          <View key={item.id} style={styles.historyItem}>
            <View>
              <Text style={styles.historyDate}>{item.date}</Text>
              <Text style={styles.historySub}>{item.items} items</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.historyCost}>{item.cost}</Text>
              <Text style={styles.historyStatus}>{item.status}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  statusCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statusValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  statusDesc: {
    fontSize: 14,
    color: '#999',
    marginBottom: 20,
  },
  progressBar: {
    height: 6,
    width: '100%',
    backgroundColor: '#eee',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  actionGrid: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    gap: 15,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  historyItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  historyDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  historySub: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  historyCost: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  historyStatus: {
    fontSize: 12,
    color: '#10B981',
    marginTop: 2,
  },
});
