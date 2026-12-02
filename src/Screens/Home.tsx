
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  Text,
  RefreshControl,
} from 'react-native';

import Layout from '../Components/Common/Layout';
import Scale from '../Components/Common/Scale';
import { getHomeCardData, mockDataRecentView } from '../Utils/mockData';
import HomeCard from '../Components/Home/HomeCard';
import RecentViewCard from '../Components/Home/RecentViewCard';
import AppHeader from '../Components/Common/AppHeader';

import { useDispatch, useSelector } from 'react-redux';
import { getAllInventoryList } from '../Redux/Slices/HomeSlice';
import { RootState } from '../Redux/Store';
import { logout } from '../../assets/assets';
import { useNavigation } from '@react-navigation/native';
import { clearAuthFields, setLogout } from '../Redux/Slices/AuthSlice';

const Home = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [refreshing, setRefreshing] = useState(false);

  const { homeStockData } = useSelector(
    (state: RootState) => state.HomeSlice,
  );

  const cardData = homeStockData
    ? getHomeCardData(homeStockData)
    : [];

  useEffect(() => {
    dispatch(getAllInventoryList() as any);
  }, [dispatch]);

  // Pull to refresh
  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);
      await dispatch(getAllInventoryList() as any);
    } catch (error) {
      console.log('Home refresh error:', error);
    } finally {
      setRefreshing(false);
    }
  }, [dispatch]);

  const cardRender = ({ item }: any) => {
    return (
      <HomeCard
        TopImage={item.TopImage}
        Title={item.Title}
        AvailableQty={item.AvailableQty}
      />
    );
  };

  const recentViewedDataRender = ({ item }: any) => {
    return (
      <RecentViewCard
        mainImage={item.mainImage}
        Title={item.Title}
        SKU={item.SKU}
        status={item.status}
      />
    );
  };

  const logoutFunction = () => {
    Alert.alert('Logout?', 'Are you sure you want to logout?', [
      {
        text: 'OK',
        onPress: async () => {
          try {
            dispatch(setLogout(false));
            dispatch(clearAuthFields());
            navigation.navigate('SignInScreen' as never);
          } catch (error) {
            console.error('Error resetting state:', error);
          }
        },
      },
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
    ]);
  };

  return (
    <Layout backgroundColor="white">
      <AppHeader
        HeaderText={'DashBoard'}
        leftImage={logout}
        leftonPress={logoutFunction}
        isLeftImgRequired
      />

      <FlatList
        data={cardData}
        renderItem={cardRender}
        keyExtractor={(item: any) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <View>
            <Text style={styles.recentText}>
              Recent Viewed Products
            </Text>

            <FlatList
              data={mockDataRecentView}
              renderItem={recentViewedDataRender}
              keyExtractor={(item: any) => item.id.toString()}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
            />
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#2196F3']}
            tintColor="#2196F3"
          />
        }
      />
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: Scale(14),
    marginTop: Scale(20),
  },

  listContainer: {
    paddingHorizontal: Scale(14),
    paddingTop: Scale(20),
    paddingBottom: Scale(20),
  },

  columnWrapper: {
    justifyContent: 'space-between',
  },

  recentText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: Scale(20),
    marginVertical: Scale(20),
  },
});

export default Home;
