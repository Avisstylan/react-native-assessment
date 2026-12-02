
import {View, StyleSheet, Image} from 'react-native';
import React, {useEffect} from 'react';
import Layout from '../Components/Common/Layout';
// import * as colors from '../styles/Colors';
import Scale from '../Components/Common/Scale';
import { splash } from '../../assets/assets';

const Splash = ({navigation}: any) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('SignUpScreen');
    }, 3000);
  });
  return (
    <Layout backgroundColor={'white'}>
      <View style={styles.container}>
      <Image
        resizeMode={'stretch'}
      source ={splash}
      style ={styles.splashImage}/>
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textSplash: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: Scale(20)
  },
  splashImage:{
     width: '100%',
    height: '100%',
  }

});

export default Splash;
