import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function Mess() {
  const menu = {
    breakfast: ['Poha', 'Tea/Coffee', 'Banana'],
    lunch: ['Dal Fry', 'Jeera Rice', 'Roti', 'Mixed Veg', 'Curd'],
    dinner: ['Paneer Butter Masala', 'Chapati', 'Fried Rice', 'Sweet'],
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Today's Menu 📅</Text>
        <Text style={styles.date}>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.mealHeader}>
          <Text style={styles.mealTitle}>🌅 Breakfast</Text>
          <Text style={styles.mealTime}>7:30 AM - 9:30 AM</Text>
        </View>
        <View style={styles.mealCard}>
          {menu.breakfast.map((item, index) => (
            <Text key={index} style={styles.menuItem}>• {item}</Text>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.mealHeader}>
          <Text style={styles.mealTitle}>☀️ Lunch</Text>
          <Text style={styles.mealTime}>12:30 PM - 2:30 PM</Text>
        </View>
        <View style={styles.mealCard}>
          {menu.lunch.map((item, index) => (
            <Text key={index} style={styles.menuItem}>• {item}</Text>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.mealHeader}>
          <Text style={styles.mealTitle}>🌙 Dinner</Text>
          <Text style={styles.mealTime}>7:30 PM - 9:30 PM</Text>
        </View>
        <View style={styles.mealCard}>
          {menu.dinner.map((item, index) => (
            <Text key={index} style={styles.menuItem}>• {item}</Text>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Mark Attendance</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  section: {
    padding: 20,
    paddingBottom: 0,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  mealTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  mealTime: {
    fontSize: 14,
    color: '#666',
  },
  mealCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  menuItem: {
    fontSize: 16,
    color: '#444',
    marginBottom: 5,
    paddingVertical: 2,
  },
  button: {
    margin: 20,
    backgroundColor: '#EF4444',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
