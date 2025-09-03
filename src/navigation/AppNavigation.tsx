import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {BottomTabParamList, RootStackParamList} from './types';
import HomeScreen from '../screens/home/HomeScreen';
import CartScreen from '../screens/cart/CartScreen';
import {
  getFocusedRouteNameFromRoute,
  NavigationContainer,
} from '@react-navigation/native';
import ProfileScreen from '../screens/profile/ProfileScreen';
import Ionicons from '../components/icon/Ionicons';
import {useTranslation} from 'react-i18next';
import UsersScreen from '../screens/users/UsersScreen';
import { useCartStore } from '../store/cartStore';

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigation = (): React.JSX.Element => {
  
  const {t} = useTranslation();
  const { cart } = useCartStore();

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Users') {
            iconName = focused ? 'apps' : 'apps-outline';
          } else {
            iconName = focused ? 'cart' : 'cart-outline';
          }

          // You can return any component that you like here!
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        headerShown: false,
        tabBarActiveTintColor: 'black', // TODO: Use Brand color here
        tabBarInactiveTintColor: 'gray',
      })}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{title: t('common.home')}}
      />
      <Tab.Screen
        name="Users"
        component={UsersScreen}
        options={{title: t('user.title', { count: 2 })}}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{title: t('cart.title'),
          tabBarBadge: cart.length > 0 ? cart.length : undefined,
        }}
      />
    </Tab.Navigator>
  );
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

const RootNavigation = (): React.JSX.Element => {

  const {t} = useTranslation();
  
  function getHeaderTitle(route: any) {
    const routeName = getFocusedRouteNameFromRoute(route) ?? 'Home';
    switch (routeName) {
      case 'Home':
        return t('common.appName');
      case 'Users':
        return t('user.title', { count: 2 });
      case 'Cart':
        return t('cart.title');
    }
  }

  return (
    <RootStack.Navigator>
      <RootStack.Screen
        name="BottomTab"
        component={BottomTabNavigation}
        options={({route}) => ({
          headerTitle: getHeaderTitle(route),
        })}
      />
      <RootStack.Screen name="Profile" component={ProfileScreen} />
    </RootStack.Navigator>
  );
};

const AppNavigation = (): React.JSX.Element => {
  return (
    <NavigationContainer>
      <RootNavigation />
    </NavigationContainer>
  );
};

export default AppNavigation;
