import React from 'react';
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';

const CustomDrawerContent = (props) => {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{flex: 1}}>
      <View style={styles.header}>
        <Image
          source={{
            uri: 'https://i.pravatar.cc/150?img=3', // your user icon
          }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Hello, Mac User</Text>
      </View>

      <View style={styles.body}>
        <DrawerItemList {...props} />

        <DrawerItem
          label="My Profile"
          onPress={() => alert('Go to Profile')}
          labelStyle={styles.itemLabel}
        />
        <DrawerItem
          label="Orders"
          onPress={() => alert('Go to Orders')}
          labelStyle={styles.itemLabel}
        />
        <DrawerItem
          label="Logout"
          onPress={() => alert('Logout')}
          labelStyle={[styles.itemLabel, {color: 'red'}]}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>v1.0.0</Text>
      </View>
    </DrawerContentScrollView>
  );
};

export default CustomDrawerContent;

const styles = StyleSheet.create({
  header: {
    padding: 20,
    backgroundColor: '#eee',
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  body: {
    flex: 1,
    paddingTop: 10,
  },
  itemLabel: {
    fontSize: 15,
    marginLeft: -10,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  footerText: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
  },
});
