import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Button,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import * as Keychain from 'react-native-keychain';
import { DUMMY_TOKEN, STORAGE_KEY, UserListAPI } from '../../utils/constant';

interface User {
  id: number;
  name: string;
  email: string;
}

const UsersScreen: React.FC = ({ navigation }: any) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    loadToken();
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const state = await NetInfo.fetch();
      if (state.isConnected) {
        const response = await fetch(UserListAPI);
        const data: User[] = await response.json();
        setUsers(data);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } else {
        const cached = await AsyncStorage.getItem(STORAGE_KEY);
        if (cached) {
          setUsers(JSON.parse(cached));
          Alert.alert('Offline', 'Loaded cached data');
        } else {
          Alert.alert('Offline', 'No cached data available');
        }
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  // Save token securely
  const saveToken = async (value: string) => {
    try {
      await Keychain.setGenericPassword('auth', value, {
        accessible: Keychain.ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY,
      });
      setToken(value);
    } catch (err) {
      console.error('Error saving token:', err);
    }
  };

  // Load token on app start
  const loadToken = async () => {
    try {
      const credentials = await Keychain.getGenericPassword();
      if (credentials) {
        setToken(credentials.password);
      } else {
        await saveToken(DUMMY_TOKEN);
      }
    } catch (err) {
      console.error('Error loading token:', err);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* <View style={styles.tokenBox}>
        <Text style={styles.tokenText}>Token: {token}</Text>
        <Button title="Reset Token" onPress={() => saveToken(DUMMY_TOKEN)} />
        <Button
          title="Clear Token"
          onPress={() => {
            Keychain.resetGenericPassword();
          }}
        />
      </View> */}
      <FlatList
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Profile', {
                name: item.name,
                email: item.email,
              });
            }}
          >
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tokenBox: {
    padding: 12,
    backgroundColor: '#e3f2fd',
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  tokenText: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  card: {
    padding: 15,
    margin: 8,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  email: {
    fontSize: 14,
    color: '#555',
  },
});

export default UsersScreen;
