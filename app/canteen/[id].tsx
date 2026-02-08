import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import RazorpayCheckout from 'react-native-razorpay';

type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  available: boolean;
};

export default function CanteenMenu() {
  const { id } = useLocalSearchParams();
  const { user } = useAuth();
  const [canteen, setCanteen] = useState<any>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchCanteenAndMenu();
  }, [id]);

  const fetchCanteenAndMenu = async () => {
    try {
      const { data: canteenData } = await supabase
        .from('canteens')
        .select('*')
        .eq('id', id)
        .single();

      const { data: menuData } = await supabase
        .from('menu_items')
        .select('*')
        .eq('canteen_id', id)
        .eq('available', true);

      setCanteen(canteenData);
      setMenu(menuData || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (itemId: string) => {
    setCart((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId]--;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const getTotal = () => {
    return Object.entries(cart).reduce((sum, [itemId, qty]) => {
      const item = menu.find((m) => m.id === itemId);
      return sum + (item?.price || 0) * qty;
    }, 0);
  };

  const handlePayment = async () => {
    const total = getTotal();
    if (total === 0) {
      Alert.alert('Error', 'Cart is empty');
      return;
    }

    setProcessing(true);

    try {
      // Create order in Supabase
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user?.id,
          canteen_id: id,
          items: cart,
          total_amount: total,
          status: 'pending',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Razorpay payment
      const options = {
        description: `Order from ${canteen?.name}`,
        currency: 'INR',
        key: process.env.EXPO_PUBLIC_RAZORPAY_KEY,
        amount: total * 100, // paise
        name: 'Roomezes',
        order_id: order.id,
        prefill: {
          email: user?.email,
        },
        theme: { color: '#EF4444' },
      };

      RazorpayCheckout.open(options)
        .then(async (data: any) => {
          // Payment success
          await supabase
            .from('orders')
            .update({ 
              status: 'confirmed', 
              payment_id: data.razorpay_payment_id 
            })
            .eq('id', order.id);

          // Trigger WhatsApp notification (backend function)
          await supabase.functions.invoke('send-order-notification', {
            body: { orderId: order.id },
          });

          Alert.alert('Success', 'Order placed! Canteen owner notified via WhatsApp.', [
            { text: 'OK', onPress: () => router.push('/(tabs)/orders') },
          ]);

          setCart({});
        })
        .catch((error: any) => {
          Alert.alert('Payment Failed', error.description || 'Please try again');
        });
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#EF4444" />
      </View>
    );
  }

  const categories = [...new Set(menu.map((item) => item.category))];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>{canteen?.name}</Text>
        </View>

        {categories.map((category) => (
          <View key={category} style={styles.section}>
            <Text style={styles.categoryTitle}>{category}</Text>
            {menu
              .filter((item) => item.category === category)
              .map((item) => (
                <View key={item.id} style={styles.menuItem}>
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>₹{item.price}</Text>
                  </View>
                  {cart[item.id] ? (
                    <View style={styles.cartControls}>
                      <TouchableOpacity
                        style={styles.cartButton}
                        onPress={() => removeFromCart(item.id)}
                      >
                        <Text style={styles.cartButtonText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.cartQty}>{cart[item.id]}</Text>
                      <TouchableOpacity
                        style={styles.cartButton}
                        onPress={() => addToCart(item.id)}
                      >
                        <Text style={styles.cartButtonText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.addButton}
                      onPress={() => addToCart(item.id)}
                    >
                      <Text style={styles.addButtonText}>Add</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}
          </View>
        ))}
      </ScrollView>

      {Object.keys(cart).length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalSection}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>₹{getTotal()}</Text>
          </View>
          <TouchableOpacity
            style={[styles.checkoutButton, processing && styles.buttonDisabled]}
            onPress={handlePayment}
            disabled={processing}
          >
            <Text style={styles.checkoutText}>
              {processing ? 'Processing...' : 'Checkout'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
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
  scrollView: {
    flex: 1,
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
  section: {
    marginTop: 20,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  menuItem: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  itemPrice: {
    fontSize: 14,
    color: '#EF4444',
    marginTop: 4,
  },
  addButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  cartControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cartButton: {
    backgroundColor: '#EF4444',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cartQty: {
    fontSize: 16,
    fontWeight: '600',
    minWidth: 20,
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  checkoutButton: {
    backgroundColor: '#EF4444',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
