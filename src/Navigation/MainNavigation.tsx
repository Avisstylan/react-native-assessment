import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import Splash from '../Screens/Splash';
import Home from '../Screens/Home';
import Product from '../Screens/Product/Product';
import ProductDetail from '../Screens/Product/ProductDetail';
import InventoryHistory from '../Screens/Product/InventoryHistory';
import EditProductDetails from '../Screens/Product/EditProductDetails';
import AddProduct from '../Screens/Product/AddProduct';
import SignInScreen from '../Screens/Auth/SignInScreen';
import SignUpScreen from '../Screens/Auth/SignUpScreen';
import BottomNavigation from './BottomNavigation';
import { useSelector } from 'react-redux';
import { RootState } from '../Redux/Store';

const Stack = createNativeStackNavigator();

function MainNavigation() {
  const {isLoggedIn} = useSelector((state: RootState) => state.AuthSlice);
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={isLoggedIn ? 'BottomNavigation' : 'Splash'}>
        <Stack.Screen
          name="Splash"
          component={Splash}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Home"
          component={Home}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="BottomNavigation"
          component={BottomNavigation}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Product"
          component={Product}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ProductDetail"
          component={ProductDetail}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="InventoryHistory"
          component={InventoryHistory}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EditProductDetails"
          component={EditProductDetails}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="AddProduct"
          component={AddProduct}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SignInScreen"
          component={SignInScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SignUpScreen"
          component={SignUpScreen}
          options={{headerShown: false}}
        />
       
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default MainNavigation;
