import React from 'react';
import { View, Text } from 'react-native';

const ProfileScreen: React.FC  = ({ route }: any) => {
  const { name,email } = route.params;
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 20 }}>User Details</Text>
      <Text>User Name: {name}</Text>
      <Text>User Email: {email}</Text>
    </View>
  );
};

export default ProfileScreen;