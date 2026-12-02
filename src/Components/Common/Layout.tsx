import React from 'react';
import {Platform, StatusBar} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const Layout = ({bgColor, ...props}: any) => {

  const backgroundColor = bgColor || '#FFFFFF';

  return (
   
    <SafeAreaView
      style={{backgroundColor: backgroundColor, flex: 1}}
      {...props}>
     
      <StatusBar
        barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
        backgroundColor="#243E88"
      />

     
      {props.children}
    </SafeAreaView>
  );
};
export default Layout;
