
/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */

import {Image, Text, View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from '../Screens/Home';
import Product from '../Screens/Product/Product';
import {homeIcon, ProductIcon} from '../../assets/assets';
import Scale from '../Components/Common/Scale';

const BottomStack = createBottomTabNavigator();

const TabIcon = ({source, label, focused}: any) => (
  <View
    style={{
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
    }}>
    <Image
      source={source}
      style={{
        tintColor: focused ? 'red' : 'black',
        resizeMode: 'contain',
        height: Scale(22),
        width: Scale(22),
      }}
    />

    <Text
      style={{
        color: focused ? 'red' : 'black',
        fontSize: Scale(12),
        textAlign: 'center',
        marginTop: Scale(4),
        width: '100%',
      }}
      numberOfLines={1}
      adjustsFontSizeToFit>
      {label}
    </Text>
  </View>
);

export default function BottomNavigation() {
  return (
    <BottomStack.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: false,
        tabBarItemStyle: {
          flex: 1,
        },
        tabBarStyle: {
          backgroundColor: 'white',
          height: Scale(75),
          paddingTop: Scale(8),
          paddingBottom: Scale(8),
        },
      }}>
      <BottomStack.Screen
        name="Home"
        component={Home}
        options={{
          headerShown: false,
          tabBarIcon: ({focused}) => (
            <TabIcon
              source={homeIcon}
              label="Home"
              focused={focused}
            />
          ),
        }}
      />

      <BottomStack.Screen
        name="Product"
        component={Product}
        options={{
          headerShown: false,
          tabBarIcon: ({focused}) => (
            <TabIcon
              source={ProductIcon}
              label="Product"
              focused={focused}
            />
          ),
        }}
      />
    </BottomStack.Navigator>
  );
}
