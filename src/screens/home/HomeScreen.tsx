import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Item, useCartStore } from '../../store/cartStore';
import ExitAppHandler from '../../hooks/ExitAppHandler';
import { ITEM_HEIGHT, PAGE_SIZE, TOTAL_ITEMS } from '../../utils/constant';
import { generateData } from '../../utils/globles';

const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [data, setData] = useState<Item[]>([]);
  const [page, setPage] = useState(0);

  const addToCart = useCartStore(state => state.addToCart);
  const removeFromCart = useCartStore(state => state.removeFromCart);
  const { cart, clearCart } = useCartStore();

  useEffect(() => {
    loadMoreData();
  }, []);

  const loadMoreData = () => {
    if (page * PAGE_SIZE >= TOTAL_ITEMS) return;
    const newData = generateData(page * PAGE_SIZE, PAGE_SIZE);
    setData(prev => [...prev, ...newData]);
    setPage(prev => prev + 1);
  };

  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.item}>
      <Text style={styles.text}>{item.title}</Text>

      <TouchableOpacity
        style={[styles.button,{backgroundColor:cart.some(user => user.id === item.id)?"#8d9cabff": '#007bff',}]}
        onPress={() => {
          cart.some(user => user.id === item.id)
            ? removeFromCart(item.id)
            : addToCart(item);
        }}
      >
        <Text style={styles.buttonText}>
          {cart.some(user => user.id === item.id) ? '-' : '+'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        onEndReached={loadMoreData}
        onEndReachedThreshold={0.5}
        getItemLayout={(_, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        initialNumToRender={10}
        maxToRenderPerBatch={20}
        windowSize={10}
        removeClippedSubviews
      />
      <ExitAppHandler />
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    height: ITEM_HEIGHT,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
  },
  text: {
    fontSize: 16,
  },
  button: {
    paddingHorizontal: 10,
    borderRadius: 15,
  },
  buttonText: {
    fontSize: 26,
    color: '#fff',
    fontWeight: '700',
  },
});

export default HomeScreen;
